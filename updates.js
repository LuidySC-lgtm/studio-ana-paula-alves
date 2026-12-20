(function(){
const version=document.querySelector('meta[name="site-version"]')?.content;
if(!version)return;
const base=new URL('.',document.currentScript.src);
if('serviceWorker' in navigator && window.isSecureContext){
navigator.serviceWorker.register(new URL('service-worker.js',base),{scope:base.pathname,updateViaCache:'none'}).catch(()=>{});
}
let checking=false,notice;
async function check(){
if(checking||document.hidden)return;
checking=true;
try{
const url=new URL('version.json',base);url.searchParams.set('t',Date.now());
const response=await fetch(url,{cache:'no-store'});
if(!response.ok)return;
const next=(await response.json()).version;
if(!next||next===version)return;
const form=document.querySelector('#booking');
const editing=form && (form.elements.name.value||form.elements.phone.value||form.elements.birth.value||form.elements.date.value);
if(editing){
if(!notice){
notice=document.createElement('div');
notice.setAttribute('role','status');
notice.style.cssText='position:fixed;top:0;left:0;right:0;z-index:10000;background:#211916;color:#fff;padding:12px;text-align:center;box-shadow:0 2px 12px #0008';
notice.append('Nova versão disponível. ');
const button=document.createElement('button');button.textContent='Atualizar página';
button.onclick=()=>{if(confirm('Atualizar e descartar os dados ainda não enviados?'))location.reload()};
notice.append(button);document.body.append(notice);
}
}else{
const key='ana-paula-reload-'+next;
if(!sessionStorage.getItem(key)){sessionStorage.setItem(key,'1');location.reload()}
}
}catch{}finally{checking=false}
}
window.addEventListener('focus',check);
document.addEventListener('visibilitychange',check);
setInterval(check,60000);
check();
})();