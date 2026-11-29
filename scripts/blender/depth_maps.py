import bpy, sys, numpy as np, mathutils
from mathutils.bvhtree import BVHTree
out=sys.argv[sys.argv.index("--")+1]
d=np.load("/Users/juliandegen/cardiosim/creative/models/stl/mesh.npz")
V=d['v'].astype(np.float64); F=d['f']
bvh=BVHTree.FromPolygons([mathutils.Vector(v) for v in V],[tuple(int(i) for i in f) for f in F])
mn=V.min(0); mx=V.max(0); print("BBOX",mn,mx)
RES=0.25
def dmap(axis,sign,name):
    # axis: ray travels along `axis` with direction sign; image axes are the other two
    a,b=[i for i in range(3) if i!=axis]
    A=np.arange(mn[a]-2,mx[a]+2,RES); B=np.arange(mn[b]-2,mx[b]+2,RES)
    dep=np.full((len(B),len(A)),np.nan,np.float32); thick=np.full_like(dep,np.nan)
    start=(mx[axis]+50) if sign<0 else (mn[axis]-50)
    dirv=[0,0,0]; dirv[axis]=sign; dirv=mathutils.Vector(dirv)
    for j,bv in enumerate(B):
        for i,av in enumerate(A):
            o=[0,0,0]; o[a]=av; o[b]=bv; o[axis]=start
            loc,nor,idx,dist=bvh.ray_cast(mathutils.Vector(o),dirv)
            if loc is None: continue
            dep[j,i]=loc[axis]
            l2,n2,i2,d2=bvh.ray_cast(loc+dirv*0.02,dirv)
            if l2 is not None: thick[j,i]=d2+0.02
    np.savez(f"{out}/{name}.npz",dep=dep,thick=thick,A=A,B=B)
dmap(2,-1,"top"); dmap(1,1,"front"); dmap(1,-1,"back"); dmap(2,1,"bottom")
# wall thickness along the inward normal, sampled at random faces
rng=np.random.default_rng(1); idx=rng.choice(len(F),60000,replace=False)
tri=V[F[idx]]; c=tri.mean(1); n=np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0]); n/=np.linalg.norm(n,axis=1)[:,None]
th=[]
for p,nn in zip(c,n):
    l,_,_,dd=bvh.ray_cast(mathutils.Vector(p-nn*0.01),mathutils.Vector(-nn))
    th.append(dd if l is not None else np.nan)
np.savez(f"{out}/wall.npz",c=c,n=n,th=np.array(th))
