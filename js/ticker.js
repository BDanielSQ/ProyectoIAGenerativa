// Simula un ticker en tiempo real con precios ficticios
const coins = [
  {symbol:'BTC',price:68000},
  {symbol:'ETH',price:3300},
  {symbol:'BNB',price:520},
  {symbol:'SOL',price:120},
  {symbol:'ADA',price:0.65}
];
function formatPrice(p){
  if(p>=1000) return '$'+(Math.round(p)).toLocaleString();
  return '$'+p.toFixed(2);
}
function randomWalk(obj){
  const change = (Math.random()-0.5)*0.02*obj.price; // small volatility
  obj.price = Math.max(0.0001, obj.price + change);
}
function renderTicker(){
  const cont = document.getElementById('ticker');
  cont.innerHTML = '';
  coins.forEach(c=>{
    const el = document.createElement('div'); el.className='ticker-item';
    const up = (Math.random()>0.5);
    const p = document.createElement('div'); p.className='symbol'; p.textContent=c.symbol;
    const v = document.createElement('div'); v.className='value'; v.innerHTML= formatPrice(c.price);
    el.appendChild(p); el.appendChild(v);
    cont.appendChild(el);
  });
}
function stepTicker(){
  coins.forEach(randomWalk);
  renderTicker();
}
setInterval(stepTicker,1500);
window.addEventListener('load', renderTicker);
