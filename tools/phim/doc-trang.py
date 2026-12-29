# đọc các trang bài: phim chính của bài, và lời thoại trong mục Conversation
import re,html,json,sys,glob,os
def text(s):
    t=re.sub(r'(?is)<(script|style|noscript).*?</\1>',' ',s); t=re.sub(r'(?i)<(br|/p|/div|/li|/h\d|/ul|/td|/tr)[^>]*>','\n',t); t=html.unescape(re.sub(r'<[^>]+>','',t)); t=re.sub(r'[ \t\xa0\u200b]+',' ',t); return re.sub(r'\s*\n\s*','\n',t)
def media(s):
    O=[]
    for m in re.finditer(r'data-media-id="(\d+)"[^>]*?data-title="([^"]*)"',s):
        k=s.find('data-media-id=',m.end()); b=s[m.start():k if k>0 else m.start()+30000]; U=sorted(set(re.sub(r'\?.*','',html.unescape(u)) for u in re.findall(r'https?://[^"\' ]+\.mp4',b))); D=re.search(r'data-duration="(\d+)"',b); O.append({'id':m[1],'t':html.unescape(m[2]),'u':U,'d':D and int(D[1])})
    return O
if __name__=='__main__':
    for f in sorted(glob.glob(sys.argv[1]+'/*.html'),key=lambda f:[int(x) for x in re.findall(r'\d+',os.path.basename(f))]):
        s=open(f,encoding='utf8').read(); M=media(s); print(os.path.basename(f)[:-5],[(x['t'][:46],len(x['u'])) for x in M][:4])
