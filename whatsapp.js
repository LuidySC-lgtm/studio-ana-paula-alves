(function(){
const phone='5547996544732';
const message='Oi Ana, vim do teu estúdio, vim do site. Quero marcar um horário com você';
const mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function whatsappUrl(text,webOnly=false){
const url=new URL(mobile&&!webOnly?'https://wa.me/'+phone:'https://web.whatsapp.com/send');
if(!mobile||webOnly)url.searchParams.set('phone',phone);
if(text)url.searchParams.set('text',text);
return url.toString();
}
window.anaWhatsAppUrl=whatsappUrl;
document.querySelectorAll('a[href^="https://wa.me/"]').forEach(link=>{
const url=new URL(link.href);
link.href=whatsappUrl(url.searchParams.get('text')||'');
link.removeAttribute('target');
});
const copy=document.querySelector('#copy-whatsapp');
if(copy)copy.addEventListener('click',async()=>{
const status=document.querySelector('#whatsapp-status');
try{
if(!navigator.clipboard)throw new Error('Clipboard unavailable');
await navigator.clipboard.writeText(message);
status.textContent='Mensagem copiada. Envie para +55 47 99654-4732 no WhatsApp.';
}catch{
status.textContent='WhatsApp da Ana: +55 47 99654-4732';
window.prompt('Copie a mensagem e envie ao WhatsApp da Ana:',message);
}
});
})();