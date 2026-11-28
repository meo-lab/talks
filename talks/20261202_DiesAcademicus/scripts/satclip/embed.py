import numpy as np, torch, time, sys
from global_land_mask import globe
from load_enc import load
W='/tmp/claude-1000/-home-marc-projects/0e1516b2-2fb3-56f0-b57b-0d291d5cfc95/scratchpad/satclip'
torch.set_num_threads(8)
res=0.25
lats=np.arange(90-res/2,-90,-res); lons=np.arange(-180+res/2,180,res)
LON,LAT=np.meshgrid(lons,lats)
land=globe.is_land(LAT,LON)
# exclude Antarctica interior? keep all land
print('grid',LAT.shape,'land cells',land.sum())
enc,_=load(W+'/satclip-vit16-l40.ckpt')
pts=np.stack([LON[land],LAT[land]],1)
out=np.zeros((len(pts),256),np.float32); t=time.time(); B=20000
with torch.no_grad():
    for i in range(0,len(pts),B):
        out[i:i+B]=enc(torch.from_numpy(pts[i:i+B]).double()).float().numpy()
        if i%100000==0: print(i, round(time.time()-t,1), flush=True)
print('done', round(time.time()-t,1))
np.save(W+'/work/emb025.npy',out); np.save(W+'/work/land025.npy',land); np.save(W+'/work/pts025.npy',pts.astype(np.float32))
