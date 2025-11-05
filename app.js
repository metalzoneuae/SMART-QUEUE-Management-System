
fetch('products.json')
  .then(r=>r.json())
  .then(products=>{
    const grid = document.getElementById('products-grid');
    products.forEach(p=>{
      const card = document.createElement('div'); card.className='card';
      card.innerHTML = `
        <h3>${p.name}</h3>
        <p>${p.short}</p>
        <div class="features"><strong>Features:</strong> ${p.features.join(', ')}</div>
        <div class="specs"><strong>Key specs:</strong><br>${Object.entries(p.specs).map(([k,v])=>'<strong>'+k+':</strong> '+v).join('<br>')}</div>
        <p style="margin-top:10px"><a href="#${p.id}" onclick="openDetail('${p.id}');return false;">View details</a></p>
      `;
      grid.appendChild(card);
    });
    // create details area
    const details = document.getElementById('details');
    products.forEach(p=>{
      const d = document.createElement('div'); d.id=p.id; d.style.padding='14px'; d.style.borderBottom='1px solid #eee';
      d.innerHTML = `<h2>${p.name}</h2><p>${p.short}</p><h4>Features</h4><ul>${p.features.map(f=>'<li>'+f+'</li>').join('')}</ul><h4>Specifications</h4><div>${Object.entries(p.specs).map(([k,v])=>'<strong>'+k+':</strong> '+v).join('<br>')}</div>`;
      details.appendChild(d);
    });
  });
function openDetail(id){
  const el = document.getElementById(id);
  if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
}
