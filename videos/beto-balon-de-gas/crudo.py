# Llama al generador paso a paso y muestra el mensaje real si falla. Nunca imprime el pase.
import json,sys,time,uuid,httpx
def corre(space,host,api,datos,sale,img=None,tope=270):
    d=httpx.get(f'https://huggingface.co/api/spaces/{space}/jwt',timeout=20).json();H={'authorization':'Bearer '+d['accessToken']};t=time.time()
    with httpx.Client(timeout=httpx.Timeout(60,read=tope),headers=H,follow_redirects=True) as c:
        cf=c.get(host+'/config').json();P=host+cf.get('api_prefix','');dep=next(x for x in cf['dependencies'] if x.get('api_name')==api)
        if img:
            r=c.post(P+'/upload',files={'files':('i.png',open(img,'rb'),'image/png')});r.raise_for_status();f={'path':r.json()[0],'meta':{'_type':'gradio.FileData'}};datos=[f if x=='IMG' else x for x in datos]
        s=uuid.uuid4().hex[:10];r=c.post(P+'/queue/join',params={'__sign':d['token']},json={'data':datos,'fn_index':dep['id'],'session_hash':s,'trigger_id':None,'event_data':None});print('join',r.status_code,r.text[:200])
        with c.stream('GET',P+'/queue/data',params={'session_hash':s}) as q:
            for l in q.iter_lines():
                if not l.startswith('data:'):continue
                m=json.loads(l[5:]);k=m.get('msg')
                if k=='process_completed':
                    o=m['output']
                    if not m.get('success'):print('FALLA',json.dumps(o)[:600]);return
                    x=o['data'][0];
                    while not(isinstance(x,dict) and 'url' in x):x=x[0] if isinstance(x,list) else x.get('video') or x.get('image')
                    open(sale,'wb').write(c.get(x['url']).content);print(sale,'ok',round(time.time()-t),'s');return True
                elif k!='heartbeat':print(round(time.time()-t),k,m.get('rank'),m.get('rank_eta'),str(m.get('log') or '')[:200],flush=True)
