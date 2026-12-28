const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const itens=()=>$$('.peca').map(p=>({n:p.dataset.n,b:$('.nome input',p)?.value.trim(),g:$$('.tam',p).map(t=>[t.dataset.t,+$('output',t).textContent]).filter(x=>x[1])})).filter(p=>p.g.length);
const soma=()=>itens().reduce((a,p)=>a+p.g.reduce((x,y)=>x+y[1],0),0);
const linha=p=>p.g.map(([t,q])=>t==='Qtd.'?`${q} un.`:`${t}: ${q}`).join('  ')+(p.b?`  (bordar: ${p.b})`:'');
function atual(){const n=soma();$('#tot').textContent=n;$('#pl').textContent=n===1?'peça':'peças';$('.barra').hidden=!n}
document.addEventListener('click',e=>{const b=e.target.closest('.mais,.menos');if(!b)return;const o=$('output',b.parentNode);o.textContent=Math.max(0,+o.textContent+(b.className==='mais'?1:-1));b.parentNode.classList.toggle('tem',+o.textContent>0);atual()});
$$('.peca').forEach(p=>{const f=$('.fotos',p),d=$$('.pontos button',p);d.forEach((b,i)=>b.onclick=()=>f.scrollTo({left:i*f.clientWidth,behavior:'smooth'}));f.addEventListener('scroll',()=>{const k=Math.round(f.scrollLeft/f.clientWidth);d.forEach((b,i)=>b.classList.toggle('on',i===k))},{passive:true})});
const D=$('#ped');
$('#ver').onclick=()=>{$('#itens').replaceChildren(...itens().map(p=>{const x=document.createElement('p'),b=document.createElement('b');b.textContent=p.n;x.append(b,document.createElement('br'),linha(p));return x}));D.showModal()};
$('#volta').onclick=()=>D.close();
$('#env').onclick=()=>{const q=$('#quem').value.trim(),c=$('#cid').value.trim();
const m=[`Olá, ${document.body.dataset.loja}! Quero fazer este pedido pelo catálogo:`,'',...itens().map(p=>`*${p.n}*\n${linha(p)}`),'',`Total: ${soma()} ${soma()===1?'peça':'peças'}`,q&&`Loja: ${q}`,c&&`Cidade: ${c}`].filter(x=>x!==''&&x||x==='').join('\n');
window.open(`https://wa.me/${document.body.dataset.zap}?text=${encodeURIComponent(m)}`,'_blank','noopener')};
