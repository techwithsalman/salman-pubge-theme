"""Independent production-only preview. No source-directory asset fallback.

This small server is verification tooling and is never copied to the deploy ZIP.
Netlify itself supplies directory indexes, MIME types and byte-range serving.
"""
from __future__ import annotations

import argparse
import http.server
import mimetypes
import re
from pathlib import Path
from urllib.parse import unquote, urlsplit

DEFAULT_ROOT = Path.home() / "Desktop" / "Salman Pubge Portfolio 01"
for content_type, extension in [("application/javascript", ".js"), ("text/css", ".css"), ("text/plain", ".txt"), ("font/woff2", ".woff2"), ("image/webp", ".webp"), ("video/mp4", ".mp4"), ("application/manifest+json", ".webmanifest"), ("model/gltf-binary", ".glb")]:
    mimetypes.add_type(content_type, extension)


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        server = args[2] if len(args) > 2 else kwargs.get("server")
        root_dir = str(server.root) if server and hasattr(server, "root") else str(DEFAULT_ROOT)
        super().__init__(*args, directory=root_dir, **kwargs)

    def translate_path(self, path):
        target = Path(super().translate_path(path)).resolve()
        if target != self.server.root and self.server.root not in target.parents:
            return str(self.server.root / "__unavailable__")
        # Only explicit Netlify Flight aliases; never fallback to the homepage.
        clean = unquote(urlsplit(path).path)
        if clean in self.server.aliases:
            target = (self.server.root / self.server.aliases[clean].lstrip("/")).resolve()
        return str(target)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        super().end_headers()

    def do_GET(self):
        path = Path(self.translate_path(self.path))
        ranges = self.headers.get("Range")
        if not ranges or not path.is_file():
            return super().do_GET()
        match = re.fullmatch(r"bytes=(\d+)-(\d*)", ranges)
        if not match:
            return super().do_GET()
        size = path.stat().st_size
        start = int(match[1]); end = min(int(match[2]) if match[2] else size - 1, size - 1)
        if start >= size or start > end:
            self.send_response(416);self.send_header("Content-Range", f"bytes */{size}");self.end_headers();return
        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(str(path)))
        self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Content-Length", str(end - start + 1))
        self.send_header("Accept-Ranges", "bytes")
        self.end_headers()
        try:
            with path.open("rb") as f:
                f.seek(start);remaining=end-start+1
                while remaining:
                    data=f.read(min(65536, remaining))
                    if not data:break
                    self.wfile.write(data);remaining-=len(data)
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
            pass

    def handle(self):
        try:
            super().handle()
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
            pass

    def list_directory(self, path):
        self.send_error(404, "Not found")
        return None

    def do_POST(self):
        self.send_error(405, "Static preview; contact uses your email application")


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8082)
    parser.add_argument("--root", type=Path, default=DEFAULT_ROOT)
    args=parser.parse_args()
    root=args.root.resolve()
    if not (root/"index.html").is_file():
        parser.error("No index.html in production root")
    server=http.server.ThreadingHTTPServer(("127.0.0.1", args.port), Handler)
    server.root=root;server.aliases={}
    redirects=root/"_redirects"
    if redirects.is_file():
        for line in redirects.read_text(encoding="utf-8").splitlines():
            parts=line.split()
            if len(parts)==3 and parts[2]=="200" and "*" not in parts[0] and not line.startswith("#"):
                server.aliases[parts[0]]=parts[1]
    print(f"Production-only static preview: http://localhost:{args.port}/\nRoot: {root}", flush=True)
    server.serve_forever()


if __name__=="__main__":
    main()
