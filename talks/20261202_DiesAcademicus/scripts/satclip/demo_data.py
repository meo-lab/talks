import numpy as np, torch, json
from global_land_mask import globe
from load_enc import load
W='/tmp/claude-1000/-home-marc-projects/0e1516b2-2fb3-56f0-b57b-0d291d5cfc95/scratchpad/satclip/'
D='/home/marc/projects/talks/talks/20261202_DiesAcademicus/figures/act4/'
res=0.5; K=48
lats=np.arange(90-res/2,-90,-res); lons=np.arange(-180+res/2,180,res)
LON,LAT=np.meshgrid(lons,lats); land=globe.is_land(LAT,LON)
enc,_=load(W+'satclip-vit16-l40.ckpt'); torch.set_num_threads(8)
pts=np.stack([LON[land],LAT[land]],1)
with torch.no_grad(): E=enc(torch.from_numpy(pts).double()).float().numpy()
En=E/np.linalg.norm(E,axis=1,keepdims=True)
V=np.load(W+'work/svdV.npy')[:,:K]
Z=En@V; Z/=np.linalg.norm(Z,axis=1,keepdims=True)
Zq=np.clip(np.round(Z*127),-127,127).astype(np.int8)
# PCA colours (same transform as globe): recompute from 0.25 PCA fit
E25=np.load(W+'work/emb025.npy'); p25=np.load(W+'work/pts025.npy')
w=np.cos(np.radians(p25[:,1])); w/=w.sum(); mu=(E25*w[:,None]).sum(0); X=E25-mu
C=(X*w[:,None]).T@X; val,vec=np.linalg.eigh(C); vec=vec[:,val.argsort()[::-1]][:,:3]
P25=X@vec; lo=np.percentile(P25,1,0); hi=np.percentile(P25,99,0)
P=(E-mu)@vec; rgb=np.clip((P-lo)/(hi-lo),0,1)*0.78+0.22
rgbq=(rgb*255).round().astype(np.uint8)
# fine land mask at 0.125 deg, bit-packed
fr=0.125; flats=np.arange(90-fr/2,-90,-fr); flons=np.arange(-180+fr/2,180,fr)
FLON,FLAT=np.meshgrid(flons,flats); fl=globe.is_land(FLAT,FLON)
packed=np.packbits(fl.astype(np.uint8).ravel())
blob=land.astype(np.uint8).tobytes()+Zq.tobytes()+rgbq.tobytes()+packed.tobytes()
open(D+'satclip-similarity.bin','wb').write(blob)
meta={'model':'microsoft/SatCLIP-ViT16-L40','res':res,'width':int(land.shape[1]),'height':int(land.shape[0]),'nLand':int(land.sum()),'dims':K,
      'fineRes':fr,'fineWidth':int(fl.shape[1]),'fineHeight':int(fl.shape[0]),
      'layout':['coarse land mask uint8 width*height','embeddings int8 nLand*dims (unit-normalised, x127)','pca rgb uint8 nLand*3','fine land mask bits (packbits, row-major)']}
json.dump(meta,open(D+'satclip-similarity.json','w'),indent=1)
print(meta, len(blob)/1e6,'MB')
# sanity: Bonn vs Paris via quantised
def idx(lon,lat):
    r=int((90-lat)/res); c=int((lon+180)/res); flat=np.flatnonzero(land.ravel()); return np.searchsorted(flat, r*land.shape[1]+c)
b,pa=idx(7.09,50.72),idx(2.35,48.86); print('Bonn-Paris approx', (Zq[b].astype(int)@Zq[pa].astype(int))/127**2)
