// Simula tabla de mercados y actualizaciones
const samplePairs = [
  {pair:'BTC/USDT',price:68000,vol:50234},
  {pair:'ETH/USDT',price:3300,vol:41230},
  {pair:'SOL/USDT',price:120,vol:10234},
  {pair:'BNB/USDT',price:520,vol:8300},
  {pair:'ADA/USDT',price:0.65,vol:23000}
];
function format(p){return (p>=1? '$'+p.toLocaleString(): '$'+p.toFixed(4));}
function renderMarkets(){
  const cont = document.getElementById('marketsPreview');
  cont.innerHTML='';
  const table = document.createElement('table'); table.className='table';
  const thead = document.createElement('thead'); thead.innerHTML='<tr><th>Par</th><th>Precio</th><th>Cambio 24h</th><th>Volumen</th><th></th></tr>';
  const tbody = document.createElement('tbody');
  samplePairs.forEach(p=>{
    const row = document.createElement('tr');
    const change = (Math.random()*6-3).toFixed(2); // -3% a +3%
    const changeNum = parseFloat(change);
    row.innerHTML = `<td>${p.pair}</td><td>${format(p.price)}</td><td class="${changeNum>=0?'price-up':'price-down'}">${changeNum}%</td><td>${p.vol.toLocaleString()}</td><td><button class="btn">Operar</button></td>`;
    tbody.appendChild(row);
  });
  table.appendChild(thead); table.appendChild(tbody); cont.appendChild(table);
}
setInterval(renderMarkets,3000);
window.addEventListener('load', renderMarkets);
