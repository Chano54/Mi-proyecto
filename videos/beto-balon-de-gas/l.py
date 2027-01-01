import sys;from crudo import corre
img,out,dur,seed,pr=sys.argv[1:6]
corre('Lightricks/LTX-2.5','https://lightricks-ltx-2-5.hf.space','run',[pr,'IMG',1280,704,float(dur),int(seed),'conv',False,False,False],out,img)
