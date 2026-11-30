"""Synchronize existing static HTML and Flight with approved runtime data.

Only active portfolio routes are edited. Every original is retained once under
phase6/baseline/static-export. Archives, historical cases and checkpoints stay
untouched. The production packager excludes the retired routes and assets.
"""
from __future__ import annotations
import html
import json
import re
import shutil
import sys
from html.parser import HTMLParser
from pathlib import Path
from build_production import SOURCE, WORKSPACE, PROJECTS, SECTIONS, LANGUAGES, repair_flight_text_lengths

DROP = object()
POSTS = {"1": "art-helmet", "4": "command", "10": "art-airdrop", "12": "terrain", "14": "art-watchtower"}
ORIGINAL_PRELOADS = {"post-1-jpg": "art-airdrop", "post-1-png": "art-helmet", "post-2-jpg": "art-watchtower", "post-2-png": "art-convoy"}


def media_string(value: str) -> str:
    value = re.sub(r'/images/mohamedandaloussi/posts/post-(\d+)-(800|1280)\.webp', lambda m: '/images/salman/theme/' + POSTS.get(m[1], 'terrain') + '-' + m[2] + '.webp', value)
    for old, new in ORIGINAL_PRELOADS.items():
        value = value.replace('/images/mohamedandaloussi/profile/optimized/' + old + '-480.webp', '/images/salman/theme/' + new + '-480.webp')
    return value


def sanitize(value):
    if isinstance(value, dict):
        if value.get('slug') == 'salman-creative' or value.get('id') == 'salman-creative':
            return DROP
        if any(isinstance(value.get(key), str) and ('salman-creative' in value[key] or 'wixstudio' in value[key]) for key in ('url', 'href', 'src', 'item')):
            return DROP
        result = {}
        for key, child in value.items():
            item = sanitize(child)
            if item is not DROP:
                result[key] = item
        if isinstance(result.get('itemListElement'), list):
            if 'numberOfItems' in result:
                result['numberOfItems'] = len(result['itemListElement'])
            for position, item in enumerate(result['itemListElement'], 1):
                if isinstance(item, dict) and 'position' in item:
                    item['position'] = position
        return result
    if isinstance(value, list):
        if len(value) > 3 and value[0] == '$' and isinstance(value[3], dict):
            if sanitize(value[3]) is DROP:
                return DROP
        return [item for child in value if (item := sanitize(child)) is not DROP]
    if isinstance(value, str):
        if value == 'salman-creative':
            return DROP
        if value.startswith('{') and '"@context"' in value:
            try:
                nested = sanitize(json.loads(value))
                return json.dumps(nested, ensure_ascii=False, separators=(',', ':'))
            except json.JSONDecodeError:
                pass
        return media_string(value)
    return value


def sanitize_flight(stream: str) -> str:
    output = []
    position = 0
    row = re.compile(r'(?:\n)?([0-9a-f]+):(?:(T[0-9a-f]+,)|(I))?(?=[\[{"ntf]|[^\n]*T)')
    decoder = json.JSONDecoder()
    while position < len(stream):
        match = row.search(stream, position)
        if not match:
            output.append(stream[position:]);break
        output.append(stream[position:match.end()])
        start = match.end()
        if match[2] and stream[start:start+1] not in ('{', '['):
            # Plain T row (SEO keywords): leave framing to the final repair.
            boundary = re.search(r'[0-9a-f]+:(?:I\[|\[|\{|null\b|"\$)', stream[start:])
            end = start + boundary.start() if boundary else len(stream)
            output.append(media_string(stream[start:end]));position=end;continue
        try:
            model, length = decoder.raw_decode(stream[start:])
        except json.JSONDecodeError:
            output.append(stream[start:start+1]);position=start+1;continue
        cleaned = sanitize(model)
        output.append(json.dumps(None if cleaned is DROP else cleaned, ensure_ascii=False, separators=(',', ':')))
        position = start + length
    return repair_flight_text_lengths(''.join(output))


class Nodes(HTMLParser):
    VOID = {'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}
    def __init__(self, text):
        super().__init__(convert_charrefs=False)
        self.text=text;self.nodes=[];self.stack=[]
        self.lines=[0]
        self.lines.extend(m.end() for m in re.finditer('\n',text))
        self.feed(text)
    def offset(self):
        line,column=self.getpos();return self.lines[line-1]+column
    def handle_starttag(self, tag, attrs):
        start=self.offset();raw=self.get_starttag_text()
        node={'tag':tag,'attrs':dict(attrs),'start':start,'end':start+len(raw),'parent':self.stack[-1] if self.stack else None}
        self.nodes.append(node)
        if tag not in self.VOID:self.stack.append(node)
    def handle_startendtag(self,tag,attrs):
        self.handle_starttag(tag,attrs)
        if tag not in self.VOID:self.stack.pop()
    def handle_endtag(self,tag):
        for i in range(len(self.stack)-1,-1,-1):
            if self.stack[i]['tag']==tag:
                self.stack[i]['end']=self.text.find('>',self.offset())+1
                del self.stack[i:];break


def next_image(slug: str, index: int) -> str:
    # Match existing Next image loader output for a fill image, 60vw sizes.
    widths=[640,750,828,1080,1200,1920,2048,3840]
    def url(w):
        size=480 if w<=480 else 828 if w<=828 else 1200 if w<=1200 else 1920
        return f'/_img/salman/projects/{slug}-1191.webp-{size}.webp'
    srcset=', '.join(f'{url(w)} {w}w' for w in widths)
    style=f'position:absolute;height:100%;width:100%;left:0;top:0;right:0;bottom:0;color:transparent;animation-delay:{index*5}s'
    return f'<img alt="" loading="lazy" decoding="async" data-nimg="fill" style="{style}" sizes="(max-width: 1100px) 92vw, 60vw" srcSet="{srcset}" src="{url(3840)}"/>'


def sanitize_html(text: str) -> str:
    pattern=re.compile(r'<script>self\.__next_f\.push\((\[.*?\])\)</script>', re.S)
    streams=[];spans=[]
    for match in pattern.finditer(text):
        try:record=json.loads(match[1])
        except json.JSONDecodeError:continue
        if len(record)==2 and record[0]==1:
            streams.append(record[1]);spans.append(match.span())
    if streams:
        stream=sanitize_flight(''.join(streams))
        replacement='<script>self.__next_f.push('+json.dumps([1,stream],ensure_ascii=False,separators=(',',':')).replace('</script','<\\/script')+')</script>'
        for i,(a,b) in reversed(list(enumerate(spans))):text=text[:a]+(replacement if i==0 else '')+text[b:]
    parser=Nodes(text);edits=[]
    for node in parser.nodes:
        attrs=node['attrs'];tag=node['tag']
        bad=any('salman-creative' in str(value) or 'wixstudio' in str(value) for key,value in attrs.items() if key in ('src','srcset','href','imagesrcset'))
        if bad:
            target=node
            if tag=='a' and node['parent'] and node['parent']['tag'] in ('li','article'):
                target=node['parent']
            edits.append((target['start'],target['end'],''))
        if tag=='video' and '/images/mohamedandaloussi/profile/' in text[node['start']:node['end']]:
            if 'Broadcast_video' in attrs.get('class',''):
                replacement='<div class="Broadcast_captures__J1SVy" aria-hidden="true">'+''.join(next_image(slug,i) for i,slug in enumerate(PROJECTS[:4]))+'</div>'
            else:
                replacement='<img class="'+html.escape(attrs.get('class',''))+'" src="/images/salman/theme/terrain-800.webp" alt="Generated tactical theme artwork" loading="lazy" decoding="async"/>'
            edits.append((node['start'],node['end'],replacement))
        if tag=='script' and attrs.get('type')=='application/ld+json':
            begin=text.find('>',node['start'])+1;end=text.rfind('</script',node['start'],node['end'])
            try:
                cleaned=sanitize(json.loads(text[begin:end]));edits.append((begin,end,json.dumps(cleaned,ensure_ascii=False,separators=(',',':'))))
            except json.JSONDecodeError:pass
    # Prefer outer removals; do not apply nested edits using stale offsets.
    accepted=[]
    for edit in sorted(edits,key=lambda x:(x[0],-x[1])):
        if not any(a<=edit[0] and edit[1]<=b for a,b,_ in accepted):accepted.append(edit)
    for start,end,replacement in reversed(accepted):text=text[:start]+replacement+text[end:]
    return media_string(text)


def main():
    backup=WORKSPACE/'phase6/baseline/static-export'
    changed=[];remaining=[]
    for lang in LANGUAGES:
        for route in (*SECTIONS,*(f'work/{slug}' for slug in PROJECTS)):
            directory=SOURCE/'mohamedandaloussi'/lang/route
            if not directory.is_dir():continue
            for path in directory.iterdir():
                if not path.is_file() or path.suffix not in ('.html','.txt'):continue
                original=path.read_text(encoding='utf-8')
                updated=sanitize_html(original) if path.suffix=='.html' else sanitize_flight(original)
                if updated!=original:
                    relative=path.relative_to(SOURCE);copy=backup/relative
                    copy.parent.mkdir(parents=True,exist_ok=True)
                    if not copy.exists():shutil.copy2(path,copy)
                    path.write_text(updated,encoding='utf-8');changed.append(relative.as_posix())
                if 'salman-creative' in updated or 'wixstudio' in updated:remaining.append(path.relative_to(SOURCE).as_posix())
    report={'changed_files':changed,'wix_remaining':remaining}
    (WORKSPACE/'phase6/static-repair.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
    print(json.dumps({'changed_files':len(changed),'wix_remaining':remaining},indent=2))
    if remaining:raise RuntimeError('Wix references remain in active export')


if __name__=='__main__':
    sys.stdout.reconfigure(encoding='utf-8');main()
