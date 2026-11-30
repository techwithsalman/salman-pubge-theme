from pathlib import Path
import re,json,shutil
root=Path(__file__).resolve().parent.parent
base=root/'2mcrafters.com'
def backup(p):
    target=root/'phase6/baseline'/p.relative_to(root)
    if not target.exists():target.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(p,target)
def save(p,s):
    old=p.read_text(encoding='utf8')
    if old!=s:backup(p);p.write_text(s,encoding='utf8')
p=base/'_next/static/chunks/877-1993aea5864591d4.js';s=p.read_text(encoding='utf8')
# The case collection is the source for the carousel length, counters and Continue.
s,n=re.subn(r',\{"id":"salman-creative","project":"salman-creative"[^{}]+\}', '', s)
s=s.replace(',"salman-creative"','')
for name in ['IT.mp4','Graphic_designer.mp4','editing.mp4','meta.mp4','photog.mp4']:
    s=s.replace('"video":"'+name+'"','"video":null')
s=s.replace('l=(e,a=1280)=>`/images/mohamedandaloussi/posts/${e}-${a}.webp`', 'l=(e,a=1280)=>`/images/salman/theme/${({"post-1":"art-helmet","post-4":"command","post-10":"art-airdrop","post-12":"terrain","post-14":"art-watchtower"})[e]||"terrain"}-${a<=800?800:1280}.webp`')
s=s.replace('Explore the project channels. Legacy showreels remain pending replacement.','Explore seven projects through live site captures and original theme visuals.')
# Replace the actual extrusion profiles, not an overlay over MA geometry.
old='o=[[0,72],[0,0],[14,0],[32,34],[50,0],[64,0],[64,72],[52,72],[52,26],[32,62],[12,26],[12,72]],r=[[68,72],[92,0],[106,0],[130,72],[117,72],[99,18],[81,72]],n=[[91.5,46],[106.5,46],[109,54],[89,54]]'
new='o=[[0,72],[0,58],[46,58],[46,43],[0,43],[0,0],[60,0],[60,14],[14,14],[14,29],[60,29],[60,72]],r=[[70,72],[70,0],[84,0],[84,28],[111,0],[130,0],[97,36],[130,72],[111,72],[84,44],[84,72]],n=[[74,30],[80,30],[80,38],[74,38]]'
s=s.replace(old,new);save(p,s)
# The project provider is a separate compiled JSON module. Remove only the requested item.
for p in (base/'_next/static/chunks').rglob('*.js'):
    if p.name=='877-1993aea5864591d4.js':continue
    s=p.read_text(encoding='utf8')
    if 'salman-creative' not in s:continue
    # JSON object entries can contain nested structures; use a decoder at the enclosing object.
    starts=[m.start() for m in re.finditer(r'\{"(?:id|slug)":"salman-creative"',s)]
    for at in reversed(starts):
        value,length=json.JSONDecoder().raw_decode(s[at:]);end=at+length
        if s[at-1:at]==',':at-=1
        elif s[end:end+1]==',':end+=1
        s=s[:at]+s[end:]
    s=s.replace(',"salman-creative"','');save(p,s)
# Retire the removed development case route at the existing server boundary.
p=base/'serve.py';s=p.read_text(encoding='utf8');s=s.replace(", 'salman-creative'",'').replace("'salman-creative', ",'');save(p,s)
print('Removed Wix case from dynamic collections, replaced legacy posters/channels and MA extrusion.')
