# python3 g.py salida semilla "texto" ref1.png ref2.png   -> escena quieta con los mismos personajes
import sys,httpx,time
S,H='black-forest-labs/FLUX.2-klein-4B','https://black-forest-labs-flux-2-klein-4b.hf.space'
import crudo
def hacer(out,seed,pr,refs):
    o=httpx.Client.post;extra=[]
    def post(self,u,**k):
        if 'json' in k:
            P=u.split('/queue')[0];L=[]
            for r in refs:
                z=o(self,P+'/upload',files={'files':('i.png',open(r,'rb'),'image/png')});z.raise_for_status()
                L.append({'image':{'path':z.json()[0],'meta':{'_type':'gradio.FileData'}},'caption':None})
            k['json']['data'][1]=L
        return o(self,u,**k)
    httpx.Client.post=post
    try:return crudo.corre(S,H,'infer',[pr,[],'Distilled (4 steps)',seed,False,576,1024,4,1,False],out,None,60)
    finally:httpx.Client.post=o
if __name__=='__main__':hacer(sys.argv[1],int(sys.argv[2]),sys.argv[3],sys.argv[4:])
