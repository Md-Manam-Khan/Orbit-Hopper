from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops
import math, random
F='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
MINT=(0,255,200);VIO=(122,140,255);ORG=(255,159,67);GOLD=(255,216,74);RED=(255,61,90);CY=(120,220,255)
def make(W,H,name):
    random.seed(7);s=min(W,H)/800
    img=Image.new('RGB',(W,H));d=ImageDraw.Draw(img)
    for y in range(H):
        t=y/H;d.line([(0,y),(W,y)],fill=(int(11+22*t),int(11+8*t),int(30+50*t)))
    for _ in range(int(W*H/6000)):
        x,y=random.randrange(W),random.randrange(H);r=random.choice([1,1,2])*s
        d.ellipse([x-r,y-r,x+r,y+r],fill=(150,160,215))
    if W>H*1.5:P=[(.20,.56),(.50,.30),(.80,.52)];ty=.80
    elif H>W*1.3:P=[(.36,.62),(.68,.42),(.34,.24)];ty=.80
    else:P=[(.28,.52),(.70,.36),(.40,.17)];ty=.78
    A=[(W*x,H*y) for x,y in P];R=78*s
    def art(d,k):
        for i,(x,y) in enumerate(A):
            c=MINT if i==0 else (ORG if i==2 else VIO)
            d.ellipse([x-R,y-R,x+R,y+R],outline=c,width=int(3*s*k))
            r=15*s;d.ellipse([x-r,y-r,x+r,y+r],fill=c)
        for i in range(2):
            (x1,y1),(x2,y2)=A[i],A[i+1]
            L=math.hypot(x2-x1,y2-y1);ux,uy=(x2-x1)/L,(y2-y1)/L
            a,b=R*1.0,L-R*0.9
            n=int((b-a)/(26*s))
            for j in range(n):
                if j%2==0:
                    p=a+j*26*s;q=p+14*s
                    d.line([(x1+ux*p,y1+uy*p),(x1+ux*q,y1+uy*q)],fill=GOLD,width=int(5*s*k))
            if i==0:
                mx,my=(x1+x2)/2+ -uy*120*s,(y1+y2)/2+ux*120*s
                m=22*s;pts=[]
                for q in range(8):
                    r=m*1.25 if q%2==0 else m*.6;an=q*math.pi/4+.3
                    pts.append((mx+math.cos(an)*r,my+math.sin(an)*r))
                d.polygon(pts,fill=RED)
                gx,gy=(x1+x2)/2+uy*70*s,(y1+y2)/2-ux*70*s
                d.polygon([(gx,gy-14*s),(gx+14*s,gy),(gx,gy+14*s),(gx-14*s,gy)],fill=CY)
        x,y=A[0];an=-2.2
        for t in range(1,14):
            a2=an-t*.11;r=(10-t*.6)*s
            if r>1:d.ellipse([x+math.cos(a2)*R-r,y+math.sin(a2)*R-r,x+math.cos(a2)*R+r,y+math.sin(a2)*R+r],fill=GOLD)
        bx,by=x+math.cos(an)*R,y+math.sin(an)*R;r=20*s
        d.ellipse([bx-r,by-r,bx+r,by+r],fill=GOLD)
        sx,sy=A[2][0]+R*1.5,A[2][1]-R*1.1
        if sx<W-60*s:
            d.ellipse([sx-20*s,sy-20*s,sx+20*s,sy+20*s],outline=(90,200,255),width=int(4*s*k))
    # title
    size=int(H*.2)
    while True:
        f=ImageFont.truetype(F,size)
        if d.textlength('ORBIT HOPPER',font=f)<W*.8:break
        size-=4
    sf=ImageFont.truetype(F,int(size*.32))
    def text(d,k):
        d.text((W/2,H*ty),'ORBIT HOPPER',font=f,fill=MINT,anchor='mm',stroke_width=int(k))
        d.text((W/2,H*ty+size*.78),'ONE TAP. ENDLESS ORBITS.',font=sf,fill=GOLD,anchor='mm')
    gl=Image.new('RGB',(W,H));gd=ImageDraw.Draw(gl);art(gd,2.2);text(gd,6)
    gl=gl.filter(ImageFilter.GaussianBlur(14*s))
    img=ImageChops.screen(img,gl);d=ImageDraw.Draw(img);art(d,1);text(d,0)
    img.save('assets/'+name)
make(1920,1080,'cover-landscape-1920x1080.png')
make(800,1200,'cover-portrait-800x1200.png')
make(800,800,'cover-square-800x800.png')
