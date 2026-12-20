const services=[['Clássico','Efeito delicado e definido.'],['Volume brasileiro','Volume suave para valorizar o olhar.'],['Volume glam','Densidade e destaque para um olhar intenso.']];const $=s=>document.querySelector(s);const svgNS='http://www.w3.org/2000/svg';function path(parent,d,attrs={}){let p=document.createElementNS(svgNS,'path');p.setAttribute('d',d);for(let [k,v] of Object.entries(attrs))p.setAttribute(k,v);parent.append(p)}let art=$('#art');art.addEventListener('pointermove',e=>{let r=art.getBoundingClientRect();art.style.setProperty('--ry',((e.clientX-r.left)/r.width*30-15)+'deg');art.style.setProperty('--rx',((e.clientY-r.top)/r.height*-20+10)+'deg')});art.addEventListener('pointerleave',()=>{art.style.removeProperty('--ry');art.style.removeProperty('--rx')});services.forEach(([name,desc],i)=>{let card=document.createElement('article');card.className='card';card.innerHTML='<span class="glyph">✦</span><h3>'+name+'</h3><p>'+desc+'</p><button type="button">Selecionar</button>';card.querySelector('button').onclick=()=>{$('#service').value=name;location.hash='agendar'};$('#cards').append(card);$('#service').add(new Option(name,name))});const form=$('#booking'),date=form.elements.date,time=form.elements.time,birth=form.elements.birth;
function localDate(){let d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
date.min=localDate();
birth.max=localDate();
function slots(){
time.replaceChildren(new Option('Selecione',''));
if(!date.value)return;
for(let h=9;h<18;h++){
let v=String(h).padStart(2,'0')+':00';
if(new Date(date.value+'T'+v)>new Date())time.add(new Option(v,v));
}
}
date.addEventListener('change',slots);
function formatDate(value){return value.split('-').reverse().join('/')}
form.addEventListener('submit',e=>{
e.preventDefault();
if(!form.reportValidity())return;
let data=Object.fromEntries(new FormData(form));
if(!data.time||new Date(data.date+'T'+data.time)<=new Date()||data.birth>localDate()){
$('#status').textContent='Confira a data de nascimento e o horário escolhido.';
slots();return;
}
let message='Oi Ana! Quero solicitar um horário.\nNome: '+data.name.trim()+'\nWhatsApp: '+data.phone.trim()+'\nData de nascimento: '+formatDate(data.birth)+'\nProcedimento: '+data.service+'\nData: '+formatDate(data.date)+'\nHorário: '+data.time+'\nPode confirmar a disponibilidade?';
$('#status').textContent='Abrindo o WhatsApp da Ana. Envie a mensagem para confirmar sua solicitação.';
window.location.href='https://wa.me/5547996544732?text='+encodeURIComponent(message);
});
slots();
const shareButton=document.querySelector('#share');shareButton.onclick=async()=>{let url=location.href.split('#')[0],s=document.querySelector('#share-status');if(location.protocol==='file:'||['localhost','127.0.0.1'].includes(location.hostname)){s.textContent='Publique o site para compartilhar um link acessível aos clientes.';return}try{if(navigator.share){await navigator.share({title:'Studio Ana Paula Alves',url});return}if(navigator.clipboard){await navigator.clipboard.writeText(url);s.textContent='Link copiado.';return}}catch(e){if(e.name==='AbortError')return} s.textContent='Link do site: '+url};
