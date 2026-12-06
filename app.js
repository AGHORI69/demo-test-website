const hotels = [
  {name:'Hotel Shree Ram Palace',area:'Mahalaxmi Nagar',rating:4.3,reviews:'1,040',price:1020,priceText:'₹1,020',address:'597, Sector R, Mahalaxmi Nagar, 60 ft Road',phone:'+917898555777',class:'3-star hotel',query:'Hotel Shree Ram Palace Indore',maps:'https://www.google.com/maps/search/?api=1&query=Hotel+Shree+Ram+Palace+597+Sector+R+Mahalaxmi+Nagar+Indore',search:'https://www.google.com/search?kgmid=%2Fg%2F11k6y3lt9c&q=Hotel+Shree+Ram+Palace'},
  {name:'Hotel Bhavna Palace',area:'Nandlalpura',rating:4.8,reviews:'226',price:1320,priceText:'₹1,320',address:'11, Nandlalpura, Indore',phone:null,class:'Hotel',maps:'https://www.google.com/maps/search/?api=1&query=Hotel+Bhavna+Palace+11+Nandlalpura+Indore',search:'https://www.google.com/search?kgmid=%2Fg%2F11x_mtyx5h&q=Hotel+Bhavna+Palace'},
  {name:'Hotel RajShree',area:'Biyabani',rating:4.5,reviews:'212',price:1456,priceText:'₹1,456',address:'26, Bhakt Prahlad Nagar, Biyabani, Indore',phone:null,class:'Hotel',maps:'https://www.google.com/maps/search/?api=1&query=Hotel+RajShree+26+Bhakt+Prahlad+Nagar+Biyabani+Indore',site:'https://www.zecoho.com/hotels/indore/hotel-raj-shree-gangwal-bus-stand-indore-w8rc8b',search:'https://www.google.com/search?kgmid=%2Fg%2F11bx2kl1b5&q=Hotel+RajShree'},
  {name:'Hotel City Pride',area:'Rajwada',rating:4.3,reviews:'185',price:1575,priceText:'₹1,575',address:'Jawahar Marg, near Gurudwara, Rajwada, Indore',phone:null,class:'Hotel',maps:'https://www.google.com/maps/search/?api=1&query=Hotel+City+Pride+Jawahar+Marg+Rajwada+Indore',site:'https://hotelcityprideindore.lovable.app/',search:'https://www.google.com/search?kgmid=%2Fg%2F11kpk69jv9&q=Hotel+City+Pride'},
  {name:'Shri Vaishnav Vishranti Bhawan',area:'M.T. Cloth Market',rating:4.7,reviews:'735',price:null,priceText:'Ask for rates',address:'82, Sitlamata Bazar Main Rd, Yashwant Ganj, Indore',phone:null,class:'Hotel',maps:'https://www.google.com/maps/search/?api=1&query=Shri+Vaishnav+Vishranti+Bhawan+82+Sitlamata+Bazar+Indore',site:'http://vishrantibhavan.svgipsar.org/',search:'https://www.google.com/search?kgmid=%2Fg%2F11bzy6rt2r&q=Shri+Vaishnav+Vishranti+Bhawan'}
];
const grid=document.querySelector('#hotel-grid');
const search=document.querySelector('#search');
const sort=document.querySelector('#sort');
const count=document.querySelector('#result-count');
const empty=document.querySelector('#empty-state');
function render(){
 const term=search.value.trim().toLowerCase();
 let shown=hotels.filter(h=>`${h.name} ${h.area} ${h.address}`.toLowerCase().includes(term));
 if(sort.value==='rating')shown.sort((a,b)=>b.rating-a.rating);
 if(sort.value==='price')shown.sort((a,b)=>(a.price??Infinity)-(b.price??Infinity));
 count.textContent=String(shown.length).padStart(2,'0');
 empty.hidden=shown.length!==0;
 grid.innerHTML=shown.map(h=>{const n=hotels.indexOf(h)+1;const phoneLink=h.phone?`<a href="tel:${h.phone}">Call</a>`:'';const website=h.site?`<a href="${h.site}" target="_blank" rel="noopener noreferrer">Website ↗</a>`:'';const demos=['shree-ram-palace','bhavna-palace','rajshree','city-pride','vaishnav-vishranti'];const demoLink=`<a href="hotels/${demos[n-1]}/">Demo ↗</a>`;return `<article class="hotel-card">
  <a href="${h.search}" target="_blank" rel="noopener noreferrer" aria-label="View ${h.name} listing" class="hotel-image image-${n}"><span class="glow"></span><span class="leaf"></span><span class="building"></span><span class="arch"></span><span class="image-number">INDORE&nbsp; / &nbsp;0${n}</span><span class="image-rating"><span>★</span>${h.rating.toFixed(1)}</span></a>
  <div class="card-body"><div class="card-meta"><span class="area">${h.area}</span><span class="rating-inline"><span>★</span> ${h.rating.toFixed(1)} &nbsp;·&nbsp; ${h.reviews} reviews</span></div><h3>${h.name}</h3><p class="address">${h.address}</p><div class="card-divider"></div><div class="card-bottom"><div><div class="price-label">ESTIMATED / NIGHT</div><div class="price-value">${h.priceText}${h.price?'<small> / night</small>':''}</div></div><div class="card-actions">${phoneLink}${website}<a class="directions" href="${h.maps}" target="_blank" rel="noopener noreferrer">Directions ↗</a></div></div></div>
 </article>`}).join('');
}
search.addEventListener('input',render);sort.addEventListener('change',render);
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search.focus()}if(e.key==='Escape'&&document.activeElement===search){search.value='';render();search.blur()}});
render();