const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const n=Date.now();
const run=async(nom,name,sex,bw,sets)=>{const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,locale:'es-PE',serviceWorkers:'block'}),p=await c.newPage();
const base={leng:'es',pais:'PE',ukg:'kg',uh:'cm',sinpr:1,p:{name,sex,h:170,goal:'musculo',place:'casa',target:0,exp:'medio',days:4,dias:[0,1,3,4],hora:'18:00',ocu:3,hor:[],freno:'nose',metas:['musculo']},w:[{t:n,kg:bw}],sets:sets.map(([ex,kg,r])=>({ex,kg,r,w:1,t:n-2e8,bw,cam:2})),ws:[],cur:null,rest:90,am:[],ac:{v:9,t:n},co:{n:2,d:{},mi:[],luz:1}};
await p.addInitScript(s=>{if(!localStorage.forja1)localStorage.forja1=JSON.stringify(s)},base);await p.goto('http://localhost:8500/#rangos');await p.waitForTimeout(1500);console.log(nom,(await p.innerText('body')).slice(0,90).replace(/\n/g,' | '),await p.evaluate(()=>document.querySelector('#dlg')?.open));await p.screenshot({path:'app-'+nom+'.png'});await c.close()};
const mix=[['flexiones',0,14],['dominadas',0,9],['sentlibre',0,45],['crunch',0,30],['curl',20,8],['remo',50,8]];
await Promise.all([run('mix','Chispa','h',74,mix),]);await b.close()})()
