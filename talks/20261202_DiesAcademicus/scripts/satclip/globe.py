import numpy as np, time, sys
from PIL import Image, ImageDraw
from global_land_mask import globe as glm
W='/tmp/claude-1000/-home-marc-projects/0e1516b2-2fb3-56f0-b57b-0d291d5cfc95/scratchpad/satclip/work/'
OUT=sys.argv[1]
land=np.load(W+'land025.npy'); rgb=np.load(W+'pca_rgb025.npy')
tex=np.ones(land.shape+(3,),np.float32); tex[land]=rgb
tex=tex*0.78+0.22          # pastel, like the SatCLIP figure
res=0.25; H,Wd=land.shape
S=600; SS=2; N=180; PHI0=np.radians(18)  # frames: 2 deg per frame
n=S*SS; yy,xx=np.mgrid[0:n,0:n]; x=(xx+.5)/n*2-1; y=1-(yy+.5)/n*2
R=0.96; x/=R; y/=R; rho2=x*x+y*y; disk=rho2<=1
z=np.sqrt(np.clip(1-rho2,0,1))
frames=[]; t=time.time()
for f in range(N):
    lam0=np.radians(190-f*360/N)
    # inverse orthographic
    lat=np.arcsin(np.clip(z*np.sin(PHI0)+y*np.cos(PHI0),-1,1))
    lon=lam0+np.arctan2(x, z*np.cos(PHI0)-y*np.sin(PHI0))
    latd=np.degrees(lat); lond=(np.degrees(lon)+180)%360-180
    ld=latd[disk]; od=lond[disk]
    isl=glm.is_land(np.clip(ld,-89.99,89.99),od)
    r=np.clip(((90-ld)/res).astype(int),0,H-1); c=np.clip(((od+180)/res).astype(int),0,Wd-1)
    col=np.ones((len(ld),3),np.float32); col[isl]=tex[r[isl],c[isl]]
    img=np.ones((n,n,3),np.float32); img[disk]=col
    m=np.zeros((n,n),bool); m[disk]=isl
    edge=np.zeros_like(m); edge[1:-1,1:-1]=m[1:-1,1:-1]&(~m[:-2,1:-1]|~m[2:,1:-1]|~m[1:-1,:-2]|~m[1:-1,2:])
    img[edge]=img[edge]*0.15+0.03
    # outline circle
    ring=disk&(rho2>(1-0.006*SS))
    img[ring]=0.1
    im=Image.fromarray((img*255).astype(np.uint8)).resize((S,S),Image.LANCZOS)
    frames.append(im)
    if f%30==0: print(f, round(time.time()-t,1), flush=True)
frames[0].save(OUT,save_all=True,append_images=frames[1:],duration=66,loop=0,quality=82,method=4)
frames[0].save(OUT.replace('.webp','-frame0.png'))
print('saved', round(time.time()-t,1))
