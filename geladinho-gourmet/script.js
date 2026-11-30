// Troque pelo WhatsApp comercial: código do país + DDD + número, somente dígitos.
const WHATSAPP = "5511959223107";
const items = [];
const cart = document.querySelector("#cart");
const qty = document.querySelector("#qty");
const total = document.querySelector("#total");
const message = document.querySelector("#message");
document.querySelector("#year").textContent = new Date().getFullYear();

function money(n){return n.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});}
function notify(text){
  message.textContent=text;message.classList.add("show");
  clearTimeout(notify.timer);notify.timer=setTimeout(()=>message.classList.remove("show"),2200);
}
function refresh(){
  const count=items.reduce((s,x)=>s+x.q,0);
  const sum=items.reduce((s,x)=>s+x.q*x.price,0);
  qty.textContent=count;total.textContent=money(sum);
  cart.classList.toggle("visible",count>0);
}
document.querySelectorAll(".add").forEach(btn=>btn.addEventListener("click",()=>{
  const name=btn.dataset.name,price=Number(btn.dataset.price);
  const found=items.find(x=>x.name===name);
  if(found)found.q++;else items.push({name,price,q:1});
  refresh();notify(`${name} adicionado`);
}));
document.querySelector("#send").addEventListener("click",()=>{
  if(!items.length)return;
  if(WHATSAPP==="5511999999999"){notify("Adicione o WhatsApp real no script.js");return;}
  const lines=items.map(x=>`${x.q}x ${x.name} — ${money(x.q*x.price)}`);
  const sum=items.reduce((s,x)=>s+x.q*x.price,0);
  const text=`Olá! Gostaria de pedir para retirada:\n\n${lines.join("\n")}\n\nTotal: ${money(sum)}\n\nPode confirmar disponibilidade, horário e pagamento?`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`,"_blank","noopener,noreferrer");
});
const menu=document.querySelector(".menu"),nav=document.querySelector("#nav");
menu.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"×":"☰";
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.textContent="☰";}));
