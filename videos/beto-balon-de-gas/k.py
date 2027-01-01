import sys,httpx;from crudo import corre
import crudo
pr,out,seed=sys.argv[1:4]
# la galeria va como lista de {image:archivo}
o=crudo.httpx.Client.post
def post(self,u,**k):
    if 'json' in k:
        D=k['json']['data'];k['json']['data']=[[{'image':x,'caption':None}] if isinstance(x,dict) else x for x in D]
    return o(self,u,**k)
httpx.Client.post=post
corre('black-forest-labs/FLUX.2-klein-4B','https://black-forest-labs-flux-2-klein-4b.hf.space','infer',[pr,'IMG','Distilled (4 steps)',int(seed),False,576,1024,4,1,False],out,'a.png',100)
