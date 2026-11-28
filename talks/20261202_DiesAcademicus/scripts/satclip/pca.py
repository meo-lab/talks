import numpy as np
from PIL import Image
W='/tmp/claude-1000/-home-marc-projects/0e1516b2-2fb3-56f0-b57b-0d291d5cfc95/scratchpad/satclip/work/'
E=np.load(W+'emb025.npy'); land=np.load(W+'land025.npy'); pts=np.load(W+'pts025.npy')
w=np.cos(np.radians(pts[:,1])); w/=w.sum()
mu=(E*w[:,None]).sum(0)
X=E-mu
C=(X*w[:,None]).T@X
val,vec=np.linalg.eigh(C); idx=val.argsort()[::-1]; val=val[idx]; vec=vec[:,idx]
print('PCA var explained top10', (val[:10]/val.sum()).round(3), 'cum3', (val[:3].sum()/val.sum()).round(3))
P=X@vec[:,:3]
lo=np.percentile(P,1,0); hi=np.percentile(P,99,0)
rgb=np.clip((P-lo)/(hi-lo),0,1)
np.save(W+'pca_rgb025.npy',rgb.astype(np.float32))
img=np.ones(land.shape+(3,),np.float32); img[land]=rgb
Image.fromarray((img*255).astype(np.uint8)).save(W+'pca_map.png')
# uncentered SVD of normalised embeddings for cosine compression
En=E/np.linalg.norm(E,axis=1,keepdims=True)
G=(En*w[:,None]).T@En
s,V=np.linalg.eigh(G); o=s.argsort()[::-1]; s=s[o]; V=V[:,o]
for k in (16,24,32,48,64):
    Z=En@V[:,:k]; Zn=Z/np.linalg.norm(Z,axis=1,keepdims=True)
    rng=np.random.default_rng(0); q=rng.choice(len(En),200,replace=False); r=rng.choice(len(En),5000,replace=False)
    true=En[q]@En[r].T; approx=Zn[q]@Zn[r].T
    print(k, 'energy',(s[:k].sum()/s.sum()).round(4),'cos MAE',np.abs(true-approx).mean().round(4),'max',np.abs(true-approx).max().round(3))
np.save(W+'svdV.npy',V.astype(np.float32))
