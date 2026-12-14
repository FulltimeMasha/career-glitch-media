import sys,glob,os
from PIL import Image,ImageDraw
fs=sorted(glob.glob('sheet/t*.jpg'),key=lambda f:float(os.path.basename(f)[1:-4]))
ims=[Image.open(f) for f in fs];w,h=ims[0].size;sc=float(sys.argv[2]) if len(sys.argv)>2 else 0.25
tw,th=int(w*sc),int(h*sc);cols=int(sys.argv[3]) if len(sys.argv)>3 else 6;rows=(len(ims)+cols-1)//cols
M=Image.new('RGB',(cols*tw,rows*th),'black');d=ImageDraw.Draw(M)
for i,(im,f) in enumerate(zip(ims,fs)):
  M.paste(im.resize((tw,th)),((i%cols)*tw,(i//cols)*th));d.text(((i%cols)*tw+5,(i//cols)*th+5),os.path.basename(f),fill='red')
M.save(sys.argv[1],quality=85)
