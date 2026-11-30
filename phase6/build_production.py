"""Assemble the reviewed static export without copying the HTTrack archive.

Run from any directory. This writes ONLY a fresh Desktop output directory.
Existing output is never deleted; use --update to replace files tracked by the
previous build manifest. Reports and the ZIP are outside the deploy root.
No network access or runtime development-server behavior is required.
"""
from __future__ import annotations

import argparse
import base64
import csv
import hashlib
import html
import io
import json
import mimetypes
import re
import shutil
import sys
import zipfile
from collections import deque
from pathlib import Path
from urllib.parse import unquote, urlsplit

WORKSPACE = Path(__file__).resolve().parents[1]
SOURCE = WORKSPACE / "2mcrafters.com"
DEFAULT_OUTPUT = Path.home() / "Desktop" / "Salman Pubge Portfolio 01"
REPORTS = WORKSPACE / "phase6" / "reports"
OWNER_SEGMENT = "mohamedandaloussi"
GROUP = "(portfolio)"
GROUP_ENCODED = "!" + base64.urlsafe_b64encode(GROUP.encode()).decode().rstrip("=")
PROJECTS = ("salman-hridoy", "salman-brand", "salman-furqan", "postnexa", "toolhubpro", "prompt-library", "tech-with-salman")
SECTIONS = ("", "about", "artworks", "contact", "cv", "education", "experience", "lab", "work", "world")
LANGUAGES = ("", "fr", "es", "ar")
TEXT_SUFFIXES = {".html", ".txt", ".js", ".css", ".json", ".svg", ".webmanifest"}
ASSET_SUFFIXES = {".png", ".jpg", ".jpeg", ".webp", ".avif", ".svg", ".gif", ".ico", ".mp4", ".webm", ".mp3", ".wav", ".woff", ".woff2", ".ttf", ".otf", ".glb", ".gltf", ".bin", ".hdr", ".ktx2", ".pdf"}
KEYWORDS = "Salman Khan,Tech With Salman,Designer,Developer,UI/UX Design,Web Development,Graphic Design,Software,SaaS,AI Automation,Karachi,Pakistan"
DESCRIPTION = "Salman Khan — Designer & Developer. UI/UX design, web development, graphic design, software and AI automation."


def digest(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def destination_path(relative: str) -> str:
    """Map each independent namespace deliberately; never rename all strings."""
    relative = unquote(relative).lstrip("/")
    if relative.startswith("images/" + OWNER_SEGMENT + "/"):
        return relative.replace("images/" + OWNER_SEGMENT + "/", "images/salman/interface/", 1)
    if relative.startswith("_img/" + OWNER_SEGMENT + "/"):
        return relative.replace("_img/" + OWNER_SEGMENT + "/", "_img/salman/interface/", 1)
    if relative.startswith("_next/static/chunks/app/(standalone)/" + OWNER_SEGMENT + "/"):
        return relative.replace("/(standalone)/" + OWNER_SEGMENT + "/", "/(standalone)/" + GROUP + "/", 1)
    if relative.startswith(OWNER_SEGMENT + "/"):
        relative = relative[len(OWNER_SEGMENT) + 1:]
        relative = relative.replace("." + OWNER_SEGMENT + ".", "." + GROUP_ENCODED + ".")
    return relative


def migrate_urls(text: str) -> str:
    # Preserve /images/ and /_img/ lengths: the existing responsive loader uses
    # image.slice(8), so changing these top-level namespaces breaks its URLs.
    text = text.replace("/images/" + OWNER_SEGMENT + "/", "/images/salman/interface/")
    text = text.replace("/_img/" + OWNER_SEGMENT + "/", "/_img/salman/interface/")
    text = text.replace("/(standalone)/" + OWNER_SEGMENT + "/", "/(standalone)/" + GROUP + "/")
    text = text.replace("." + OWNER_SEGMENT + ".", "." + GROUP_ENCODED + ".")
    # Exact helper base, unlike a literal homepage href, needs an empty prefix.
    text = text.replace('let o="/' + OWNER_SEGMENT + '",r=(e="")', 'let o="",r=(e="")')
    text = text.replace("/" + OWNER_SEGMENT + "/", "/")
    # Other literal base uses are pathname comparisons and root hrefs.
    text = text.replace('"/' + OWNER_SEGMENT + '"', '"/"')
    text = text.replace("'/" + OWNER_SEGMENT + "'", "'/'")
    # Root canonical path has no URL-visible route-group segment.
    text = re.sub(r'("c"\s*:\s*\[\s*""\s*,\s*)"' + OWNER_SEGMENT + r'"\s*,?', r'\1', text)
    text = text.replace('"name":"' + OWNER_SEGMENT + '"', '"name":"' + GROUP + '"')
    text = text.replace('"paramKey":"' + OWNER_SEGMENT + '"', '"paramKey":"' + GROUP + '"')
    text = text.replace('["' + OWNER_SEGMENT + '",{', '["' + GROUP + '",{')
    # This boot-time route check only selected dark styling. All retained pages
    # now belong to the portfolio; the old agency/demo alternatives are absent.
    text = re.sub(r'var x=/\^.*?\.test\(p\);', "var x=true;", text)
    return text


def repair_flight_text_lengths(stream: str) -> str:
    """Reframe React Flight T rows after changing URLs/metadata.

    This export already contains stale lengths from earlier personalization.
    T payloads here are JSON-LD or plain SEO keywords. Parse JSON-LD exactly;
    for plain strings the next Flight row provides the boundary. Ordinary
    model rows remain byte-for-byte unchanged except explicit migrations.
    """
    matches = list(re.finditer(r'(?:^|\n)([0-9a-f]+):T[0-9a-f]+,', stream))
    for match in reversed(matches):
        start = match.end()
        if stream[start:start + 1] in ("{", "["):
            try:
                _, length = json.JSONDecoder().raw_decode(stream[start:])
                end = start + length
            except json.JSONDecodeError as exc:
                raise ValueError("Unparseable JSON-LD Flight text row") from exc
        else:
            boundary = re.search(r'[0-9a-f]+:(?:I\[|\[|\{|null\b|"\$)', stream[start:])
            if not boundary:
                end = len(stream)
            else:
                end = start + boundary.start()
        prefix_new = ("\n" if match.group(0).startswith("\n") else "") + match.group(1) + ":T" + format(len(stream[start:end].encode("utf-8")), "x") + ","
        stream = stream[:match.start()] + prefix_new + stream[start:]
    return stream


def rewrite_metadata(text: str, site_url: str | None) -> str:
    # Local preview URLs must never appear in a production resource or route.
    text = re.sub(r'https?://(?:localhost|127\.0\.0\.1):8081', "", text)
    if site_url:
        text = text.replace("https://salman-portfolio-new.netlify.app", site_url.rstrip("/"))
    # Correct the inherited regional keyword cloud, including Flight T rows.
    text = re.sub(r'(<meta\s+name="keywords"\s+content=")[^"]*("\s*/?>)', lambda m: m[1] + KEYWORDS + m[2], text)
    text = re.sub(r'((?:^|\n)[0-9a-f]+:T[0-9a-f]+,)(?:Salman Khan,)[\s\S]*?(?=[0-9a-f]+:\[)', lambda m: m[1] + KEYWORDS, text)
    # JSON-LD and text/meta records contain no permission to enable analytics.
    text = text.replace('"lang":"fr"', '"lang":"en"')
    text = text.replace('<html lang="fr"', '<html lang="en"')
    if not site_url:
        # A final domain was not provided. Relative self-canonicals are honest;
        # --site-url sets absolute canonical/share URLs before deployment.
        text = text.replace("https://salman-portfolio-new.netlify.app/", "/")
    return text


def strip_salman_creative(text: str) -> str:
    for target in ["salman-creative", "wixstudio"]:
        while True:
            idx = text.find(target)
            if idx == -1:
                break
            start = text.rfind('{', 0, idx)
            if start == -1:
                break
            depth = 0
            end = start
            for i in range(start, len(text)):
                if text[i] == '{':
                    depth += 1
                elif text[i] == '}':
                    depth -= 1
                    if depth == 0:
                        end = i + 1
                        break
            p_start = start
            if p_start > 0 and text[p_start - 1] == ',':
                p_start -= 1
            elif end < len(text) and text[end] == ',':
                end += 1
            text = text[:p_start] + text[end:]
    return text


def transform_text(text: str, relative: str, site_url: str | None) -> str:
    if relative.endswith(".html"):
        # Decode embedded Flight before touching paths: escaped JSON needs a
        # structural pass, not a blind replacement across serialized layers.
        pattern = re.compile(r'<script>self\.__next_f\.push\((\[.*?\])\)</script>', re.S)
        chunks = []
        spans = []
        for m in pattern.finditer(text):
            try:
                record = json.loads(m[1])
            except json.JSONDecodeError:
                continue
            if len(record) == 2 and record[0] == 1 and isinstance(record[1], str):
                chunks.append(record[1]); spans.append(m.span())
        if chunks:
            flight = repair_flight_text_lengths(rewrite_metadata(migrate_urls("".join(chunks)), site_url))
            flight = strip_salman_creative(flight)
            replacement = "<script>self.__next_f.push(" + json.dumps([1, flight], ensure_ascii=False, separators=(",", ":")).replace("</script", "<\\/script") + ")</script>"
            for index, (a, b) in reversed(list(enumerate(spans))):
                text = text[:a] + (replacement if index == 0 else "") + text[b:]
        text = rewrite_metadata(migrate_urls(text), site_url)
        # Remove retired Wix SSR links and project payloads
        text = re.sub(r'<img [^>]*salman-creative-1191\.webp[^>]*>', '', text)
        text = re.sub(r'<a\b[^>]*href="[^"]*(?:salman-creative|wixstudio)[^"]*"[^>]*>[\s\S]*?</a>', "", text, flags=re.I)
        text = strip_salman_creative(text)
        text = re.sub(r'<!--(?:[^-]|-(?!->))*HTTrack[\s\S]*?-->', "", text, flags=re.I)
        return text
    text = rewrite_metadata(migrate_urls(text), site_url)
    text = strip_salman_creative(text)
    return repair_flight_text_lengths(text) if relative.endswith(".txt") else text


class Builder:
    def __init__(self, output: Path, site_url: str | None, network_log: Path | None):
        self.output = output
        self.site_url = site_url
        self.files: dict[str, bytes] = {}
        self.provenance: dict[str, dict] = {}
        self.queue = deque()
        self.queued = set()
        self.routes = []
        self.missing = set()
        self.excluded = set()
        self.network_log = network_log
        self.all_files = [p for p in SOURCE.rglob("*") if p.is_file()]
        self.path_index = {p.relative_to(SOURCE).as_posix(): p for p in self.all_files}
        self.chunk_ids = {}
        for p in (SOURCE / "_next/static/chunks").rglob("*.js"):
            s = p.read_text(encoding="utf-8")
            match = re.search(r'\.push\(\[\s*\[([\d,\s]+)\]', s)
            if match:
                for cid in match[1].replace("\n", "").replace(" ", "").split(","):
                    if cid:
                        self.chunk_ids.setdefault(cid, []).append(p.relative_to(SOURCE).as_posix())

    def blocked_asset(self, rel: str) -> bool:
        # No original-owner video, portrait, old client project, or archive.
        if "salman-creative" in rel:
            return True
        if rel.startswith(("images/mohamedandaloussi/profile/", "images/mohamedandaloussi/posts/")):
            return True
        if re.search(r'images/mohamedandaloussi/laptop/(?:case-|office-|portrait-jacket|badge-photo|plant\.)', rel):
            return True
        if rel.startswith(("images/portfolio/", "_img/portfolio/", "images/hero/", "images/clients/", "images/partners/", "images/blog/")):
            return True
        if rel.startswith("_ext/www.googletagmanager.com/"):
            return True
        return False

    def add(self, rel: str, reason: str):
        rel = unquote(urlsplit(html.unescape(rel)).path).lstrip("/")
        rel = rel.replace("\\", "/")
        if not rel or "$" in rel or "{" in rel or rel.startswith("data:"):
            return
        if self.blocked_asset(rel):
            self.excluded.add(rel)
            return
        if rel in self.queued:
            return
        if rel not in self.path_index:
            self.missing.add(rel)
            return
        self.queued.add(rel)
        self.queue.append((rel, reason))

    def seed(self):
        for language in LANGUAGES:
            for route in (*SECTIONS, *("work/" + slug for slug in PROJECTS)):
                sub = "/".join(p for p in (language, route) if p)
                source_dir = SOURCE / OWNER_SEGMENT / sub
                if not (source_dir / "index.html").is_file():
                    continue
                self.routes.append("/" + (sub + "/" if sub else ""))
                for p in source_dir.iterdir():
                    if p.is_file() and p.suffix in (".html", ".txt"):
                        self.add(p.relative_to(SOURCE).as_posix(), "allowlisted page/Flight route")
        self.add("manifest.webmanifest", "web app manifest")
        self.add("theme/pubg.css", "approved visual theme")
        self.add("_next/static/chunks/8734.c7e0a9326b6dad2c.js", "Three.js interactive 3D gallery chunk")
        self.add("_next/static/chunks/bd904a5c.7ce1355f3bdfebab.js", "Three.js core runtime chunk")
        # Generated/user-supplied dynamic image families: responsive sources
        # are computed from base names, so static URL regex alone misses them.
        for rel in self.path_index:
            # Source-resolution PNG renders are authoring masters. Runtime
            # variants are WebP; only explicitly referenced PNGs (e.g. the
            # approved footer and icon) enter through dependency traversal.
            if rel.startswith(("images/salman/theme/", "images/mohamedandaloussi/gallery/")) and Path(rel).suffix in {".webp", ".png", ".jpg", ".mp4", ".webm"}:
                self.add(rel, "approved theme and gallery asset family")
            if rel.startswith(("images/salman/projects/", "_img/salman/projects/")) and any("/" + slug + "-" in rel for slug in PROJECTS):
                self.add(rel, "seven approved project responsive variants")
        for path in ("images/mohamedandaloussi/laptop/salman-pubg-character.png", "images/salman/Salman-Khan-CV.pdf"):
            self.add(path, "user-supplied identity asset")
        # The existing UI dynamically chooses sizes from these families.
        for rel in self.path_index:
            if rel.startswith("images/mohamedandaloussi/laptop/") and re.search(r'/(?:iphone|robot-body|robot-hand)-', rel):
                self.add(rel, "existing interface asset; permission requires review")
        if self.network_log:
            records = json.loads(self.network_log.read_text(encoding="utf-8"))
            if isinstance(records, dict):
                records = records.get("requests", records.get("urls", []))
            for record in records:
                url = record if isinstance(record, str) else record.get("url", "")
                if urlsplit(url).hostname in ("localhost", "127.0.0.1"):
                    self.add(urlsplit(url).path, "observed browser network request")

    def dependencies(self, text: str, rel: str):
        # Read URLs before migration because the source namespace is the key.
        decoded = text.replace('\\"', '"').replace("\\/", "/")
        refs = re.findall(r'(?:["\x27`(=\s])((?:/?_next/static/|/images/|/_img/|/theme/|/icons/|/patterns/|/manifest\.webmanifest)[^"\x27`\s<>\\)]*)', decoded)
        for ref in refs:
            # Parentheses in Next app chunk paths are legitimate. Scan them
            # independently below rather than truncating CSS url() endings.
            if "/app/" in ref:
                continue
            path = ref.split("?")[0].rstrip(",;")
            if Path(path).suffix in TEXT_SUFFIXES | ASSET_SUFFIXES:
                self.add(path, "literal dependency of " + rel)
        for ref in re.findall(r'(?:/?_next/)?static/(?:chunks|css|media)/[^"\x27`\s<>\\]+?\.(?:js|css|woff2?|ttf|otf)', decoded):
            self.add(ref if ref.startswith(("/_next/", "_next/")) else "_next/" + ref, "Next runtime dependency of " + rel)
        if rel.endswith(".css"):
            for ref in re.findall(r'url\(["\x27]?([^"\x27)]+)', decoded):
                if ref.startswith(("data:", "#")):
                    continue
                if ref.startswith("/"):
                    self.add(ref, "CSS asset of " + rel)
                else:
                    absolute = (SOURCE / rel).parent / ref
                    self.add(absolute.resolve().relative_to(SOURCE.resolve()).as_posix(), "CSS asset of " + rel)
        if rel.endswith(".js"):
            for cid in re.findall(r'\.e\((\d+)\)', text):
                choices = self.chunk_ids.get(cid, [])
                if len(choices) == 1:
                    self.add(choices[0], "webpack lazy chunk " + cid + " from " + rel)
                elif choices:
                    # Duplicate downloaded revisions exist only in unrelated
                    # agency pages. Existing entrypoint references disambiguate.
                    preferred = next((x for x in choices if x in self.queued), choices[0])
                    self.add(preferred, "webpack lazy chunk " + cid + " from " + rel)

    def collect(self):
        self.seed()
        while self.queue:
            rel, reason = self.queue.popleft()
            source = self.path_index[rel]
            data = source.read_bytes()
            if source.suffix in TEXT_SUFFIXES:
                text = data.decode("utf-8-sig")
                self.dependencies(text, rel)
                data = transform_text(text, rel, self.site_url).encode("utf-8")
            dest = destination_path(rel)
            self.files[dest] = data
            self.provenance[dest] = {"source": rel, "reason": reason}
        self.make_config()

    def make_config(self):
        # Next fetches .txt payloads directly; no dynamic server is involved.
        redirects = ["# Explicit Flight aliases; missing assets remain real 404s."]
        for route in self.routes:
            if route != "/":
                redirects.append(route.rstrip("/") + ".txt " + route + "index.txt 200")
        self.generated("_redirects", "\n".join(redirects) + "\n", "explicit static route aliases")
        csp = "default-src 'self'; base-uri 'self'; object-src 'none'; connect-src 'self'; img-src 'self' data: blob:; media-src 'self' blob:; font-src 'self' data:; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:; style-src 'self' 'unsafe-inline'; frame-src 'none'; frame-ancestors 'self'; form-action 'self' mailto:"
        headers = "/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  Content-Security-Policy: " + csp + "\n  Cache-Control: public, max-age=0, must-revalidate\n\n/_next/static/*\n  Cache-Control: public, max-age=3600, must-revalidate\n\n/*.txt\n  Content-Type: text/plain; charset=utf-8\n\n/manifest.webmanifest\n  Content-Type: application/manifest+json\n\n/*.glb\n  Content-Type: model/gltf-binary\n"
        self.generated("_headers", headers, "static hosting MIME and local-only resource policy")
        self.generated("netlify.toml", '[build]\n  publish = "."\n\n[build.processing]\n  skip_processing = true\n', "Netlify static upload configuration")
        self.generated("404.html", '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | Salman Khan</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#141814;color:#f5f1e8;font:18px system-ui}main{padding:32px;max-width:600px}a{color:#e5a62b}</style><main><p>TECH WITH SALMAN</p><h1>Page not found</h1><p>This page is unavailable.</p><a href="/">Return to the portfolio</a></main></html>\n', "real static 404")
        manifest = json.loads(self.files["manifest.webmanifest"].decode())
        manifest["start_url"] = "/"; manifest["scope"] = "/"; manifest["id"] = "/"
        self.files["manifest.webmanifest"] = json.dumps(manifest, ensure_ascii=False, separators=(",", ":")).encode()
        self.generated("robots.txt", "User-agent: *\nDisallow:\n", "static robots policy; no invented domain")

    def generated(self, rel: str, content: str, reason: str):
        self.files[rel] = content.encode("utf-8")
        self.provenance[rel] = {"source": "generated locally", "reason": reason}

    def write(self, update: bool):
        output = self.output.resolve()
        if output != DEFAULT_OUTPUT.resolve():
            raise RuntimeError("Output must be the explicitly requested Desktop folder")
        REPORTS.mkdir(parents=True, exist_ok=True)
        previous_path = REPORTS / "production-build-manifest.json"
        if output.exists():
            if not update:
                raise RuntimeError("Destination exists. Review it first, then use --update for tracked files only.")
            if not previous_path.exists():
                raise RuntimeError("No previous tracked manifest; refusing to overwrite an existing directory.")
            previous = json.loads(previous_path.read_text(encoding="utf-8"))
            for rel in set(previous["files"]) - set(self.files):
                candidate = (output / rel).resolve()
                if output not in candidate.parents:
                    raise RuntimeError("Unsafe stale-file path")
                if candidate.is_file():
                    if digest(candidate.read_bytes()) != previous["files"][rel]["sha256"]:
                        raise RuntimeError("Refusing to remove user-modified output: " + rel)
                    candidate.unlink()
        output.mkdir(parents=True, exist_ok=True)
        for rel, data in self.files.items():
            candidate = (output / rel).resolve()
            if output not in candidate.parents:
                raise RuntimeError("Unsafe output path")
            candidate.parent.mkdir(parents=True, exist_ok=True)
            candidate.write_bytes(data)
        inventory = {rel: {"bytes": len(data), "sha256": digest(data), **self.provenance[rel]} for rel, data in sorted(self.files.items())}
        original_bytes = sum(p.stat().st_size for p in WORKSPACE.rglob("*") if p.is_file() and "phase6" not in p.relative_to(WORKSPACE).parts)
        source_bytes = sum(p.stat().st_size for p in self.all_files)
        report = {"output": str(output), "routes": self.routes, "original_workspace_bytes": original_bytes, "source_website_bytes": source_bytes, "production_bytes": sum(len(x) for x in self.files.values()), "file_count": len(self.files), "files": inventory, "excluded_references": sorted(self.excluded), "unresolved_static_candidates": sorted(self.missing), "site_url": self.site_url}
        previous_path.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
        with (REPORTS / "production-asset-inventory.csv").open("w", newline="", encoding="utf-8-sig") as f:
            writer = csv.writer(f);writer.writerow(["Production path", "Bytes", "SHA-256", "Source", "Dependency reason"])
            for rel, record in inventory.items():
                writer.writerow([rel, record["bytes"], record["sha256"], record["source"], record["reason"]])
        (REPORTS / "production-routes.json").write_text(json.dumps(self.routes, indent=2), encoding="utf-8")
        # The archive has index.html directly at root, not an extra folder.
        archive = output.parent / "Salman-Pubge-Portfolio-01.zip"
        if archive.exists() and not update:
            raise RuntimeError("Requested ZIP already exists. Review it before using --update.")
        with zipfile.ZipFile(archive, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
            for rel in sorted(self.files):
                z.writestr(rel, self.files[rel])
        report["zip"] = str(archive);report["zip_bytes"] = archive.stat().st_size
        previous_path.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
        print(json.dumps({k: v for k, v in report.items() if k != "files"}, ensure_ascii=False, indent=2))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--update", action="store_true", help="Update only tracked output files after an initial build")
    parser.add_argument("--site-url", help="Approved final HTTPS domain, otherwise no domain is invented")
    parser.add_argument("--network-log", type=Path, help="JSON list of observed local request URLs")
    parser.add_argument("--dry-run", action="store_true", help="Analyze in memory only; do not write output/ZIP")
    args = parser.parse_args()
    if args.site_url and not re.fullmatch(r'https://[A-Za-z0-9.-]+/?', args.site_url):
        parser.error("--site-url must be an HTTPS origin without a route")
    builder = Builder(DEFAULT_OUTPUT, args.site_url, args.network_log)
    builder.collect()
    if args.dry_run:
        print(json.dumps({"routes": len(builder.routes), "files": len(builder.files), "bytes": sum(map(len, builder.files.values())), "missing": sorted(builder.missing), "excluded": sorted(builder.excluded)}, indent=2))
    else:
        builder.write(args.update)


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
