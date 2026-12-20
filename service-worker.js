self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
const request=event.request,url=new URL(request.url),scope=new URL(self.registration.scope);
if(request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
if(request.mode==='navigate'){
url.searchParams.set('_fresh',Date.now().toString());
event.respondWith(fetch(url.toString(),{cache:'no-store'}).catch(()=>fetch(request)));
}else{
event.respondWith(fetch(request,{cache:'no-store'}).catch(()=>fetch(request)));
}
});