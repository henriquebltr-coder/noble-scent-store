const scents=[
  {name:'Crimson 540',inspired:'Baccarat Rouge 540',tag:'BEST SELLER'},
  {name:'Ventura',inspired:'Creed Aventus'},
  {name:'Visionaire',inspired:'Louis Vuitton Imagination'},
  {name:'Deep Bleu',inspired:'Bleu de Chanel'},
  {name:'Shadow Wood',inspired:'Tom Ford Oud Wood'},
  {name:'Nomad Oud',inspired:'Louis Vuitton Ombre Nomade'},
  {name:'Gold District',inspired:'Paco Rabanne One Million'},
  {name:'Velvet Street',inspired:'Bond No.9 Lafayette Street'},
  {name:'Ascend',inspired:'YSL Y Eau de Parfum',tag:'NEW SCENT'},
  {name:'Horizon',inspired:'Louis Vuitton Pacific Chill',tag:'NEW SCENT'},
  {name:'Noir Amber',inspired:'Christian Clive Blonde Amber',tag:'NEW SCENT'}
];
const prices={1:27,2:54,3:81};
const checkoutLinks={
  1:'https://morrowessentials.com/checkouts/cn/hWNJEQAcA5img2ZkxwIFIQ66/en-us?_r=AQABiAzLKo5Jk5JoWhwkGa8mR_TY64sc9YobxupFdWv1oyLjAyku&cart_link_id=stfVGmcl&fbclid=fbclid&properties=eyJKYXIgMSBzY2VudCI6IkNyaW1zb24gNTQwIn0&skip_shop_pay=true&utm_campaign=CampanhaTesteUtms%7C00000000000000001&utm_content=ContentTesteUtms%7C00000000000000003&utm_medium=adsetTesteUtms%7C00000000000000002&utm_source=FB&utm_term=usesPixel',
  2:'https://morrowessentials.com/checkouts/cn/hWNJEQAcA5img2ZkxwIFIQ66/en-us?_r=AQABqxo2mb-27jSyuQngNE7jY4-xZJ-pwb_00aoYv1vnNJ7Vwa7i&cart_link_id=DXT2EWcI&fbclid=fbclid&properties=eyJKYXIgMSBzY2VudCI6IkNyaW1zb24gNTQwIiwiSmFyIDIgc2NlbnQiOiJWZW50dXJhIiwiQnVuZGxlIGdpZnQiOiIxIGZyZWUgZ2lmdCJ9&skip_shop_pay=true&utm_campaign=CampanhaTesteUtms%7C00000000000000001&utm_content=ContentTesteUtms%7C00000000000000003&utm_medium=adsetTesteUtms%7C00000000000000002&utm_source=FB&utm_term=usesPixel',
  3:'https://morrowessentials.com/checkouts/cn/hWNJEQAcA5img2ZkxwIFIQ66/en-us?_r=AQABdHzfonv9Pb5d5NWteVTUeWafZdgw01znESskJWcwhkibasf5&cart_link_id=m4xwmXBF&fbclid=fbclid&properties=eyJKYXIgMSBzY2VudCI6IkNyaW1zb24gNTQwIiwiSmFyIDIgc2NlbnQiOiJWZW50dXJhIiwiSmFyIDMgc2NlbnQiOiJWaXNpb25haXJlIiwiQnVuZGxlIGdpZnRzIjoiMyBmcmVlIGdpZnRzIn0&skip_shop_pay=true&utm_campaign=CampanhaTesteUtms%7C00000000000000001&utm_content=ContentTesteUtms%7C00000000000000003&utm_medium=adsetTesteUtms%7C00000000000000002&utm_source=FB&utm_term=usesPixel'
};
const scentByJar=[0,1,2];
let tier=1,activeJar=0,cartItems=0,activeSlide=0,cartKits=[];
const money=n=>`$${n.toFixed(2)}`;
const bundleList=document.querySelector('#bundleList');
const picker=document.querySelector('#picker');
const pickList=document.querySelector('#pickList');

function renderGiftbox(){
  const unlocked=tier===3?3:tier===2?1:0;
  const gifts=[['$11.27','Store Credit','♙'],['$19.00','Mystery Gift','♧'],['$4.90','FREE Shipping','➤']];
  document.querySelector('#giftbox').innerHTML=`<div class="gift-tab">♧ &nbsp; GIFTS ${unlocked?'UNLOCKED':'LOCKED'}</div><div class="gift-list">${gifts.map(([value,label,icon],i)=>`<div class="gift ${i<unlocked?'unlocked':'locked'}"><span>${i<unlocked?icon:'🔒'}</span><p><b>${i<unlocked?label:'Locked'}</b><small>${i<unlocked?value:'Unlock with more jars'}</small></p><i>${i<unlocked?'✓':'＋'}</i></div>`).join('')}</div><small>${tier===3?'All 3 gifts unlocked. Added to your cart free.':tier===2?'Add 1 more jar to unlock the last 2 gifts.':'Add 2 jars to reveal your first gift.'}</small>`;
}
function renderJarRow(index){
  const scent=scents[scentByJar[index]];
  const row=document.createElement('div');row.className='jar-row';
  row.innerHTML=`<span class="jar-num">JAR ${index+1}</span><span class="jar-image"><img src="assets/noble-scent-crimson.png" alt=""></span><button class="scent-choice" data-jar="${index}" aria-label="Choose scent for jar ${index+1}"><span class="scent-title">${scent.name}</span>${scent.tag?` <em class="scent-tag">${scent.tag}</em>`:''}<small>Smells like ${scent.inspired}</small></button><span class="chevron">⌄</span>`;
  row.querySelector('button').addEventListener('click',()=>openPicker(index));
  return row;
}
function renderBundles(){
  bundleList.querySelectorAll('.bundle-head').forEach(button=>{
    const n=Number(button.dataset.tier);button.classList.toggle('chosen',n===tier);button.closest('.bundle-wrap').classList.toggle('chosen',n===tier);
    let details=button.nextElementSibling;
    if(!details||!details.classList.contains('bundle-details')){details=document.createElement('div');details.className='bundle-details';button.after(details)}
    details.replaceChildren();
    if(n===tier)for(let i=0;i<n;i++)details.append(renderJarRow(i));
  });
  renderGiftbox();updateTotals();
}
function updateTotals(){
  const price=prices[tier];
  document.querySelector('#subtotal').textContent=money(price);
  document.querySelector('#was').textContent=money(49*tier);
  document.querySelector('#saving').textContent=`You're Saving ${money(22*tier)}`;
  document.querySelector('#shippingDisplay').textContent=tier===1?'FREE SHIPPING UNLOCKED':'FREE SHIPPING UNLOCKED';
}
function checkoutUrlFor(kit){
  const url=new URL(checkoutLinks[kit.tier]);
  const properties={};
  kit.scents.forEach((scentIndex,index)=>properties[`Jar ${index+1} scent`]=scents[scentIndex].name);
  if(kit.tier===2)properties['Bundle gift']='1 free gift';
  if(kit.tier===3)properties['Bundle gifts']='3 free gifts';
  url.searchParams.set('properties',btoa(JSON.stringify(properties)));
  return url.toString();
}
bundleList.querySelectorAll('.bundle-head').forEach(button=>button.addEventListener('click',()=>{tier=Number(button.dataset.tier);renderBundles()}));

function openPicker(jar){
  activeJar=jar;document.querySelector('#pickJarNumber').textContent=jar+1;pickList.replaceChildren();
  scents.forEach((scent,index)=>{
    const item=document.createElement('button');item.type='button';item.className='pickitem'+(scentByJar[jar]===index?' selected':'');item.setAttribute('aria-label',`${scent.name}, smells like ${scent.inspired}`);
    item.innerHTML=`<img src="assets/noble-scent-crimson.png" alt=""><span class="picktext"><b>${scent.name}${scent.tag?` <em>${scent.tag}</em>`:''}</b><small>Smells like ${scent.inspired}</small></span><i>${scentByJar[jar]===index?'✓':''}</i>`;
    item.addEventListener('click',()=>{scentByJar[jar]=index;pickList.querySelectorAll('.pickitem').forEach(el=>{el.classList.remove('selected');el.querySelector('i').textContent=''});item.classList.add('selected');item.querySelector('i').textContent='✓'});
    pickList.append(item);
  });
  picker.hidden=false;picker.setAttribute('aria-hidden','false');document.body.classList.add('picker-open');
}
function closePicker(){picker.hidden=true;picker.setAttribute('aria-hidden','true');document.body.classList.remove('picker-open');renderBundles()}
document.querySelector('#pickClose').addEventListener('click',closePicker);
document.querySelector('#pickDone').addEventListener('click',closePicker);
picker.addEventListener('click',e=>{if(e.target===picker)closePicker()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!picker.hidden)closePicker();else closeCart()}});

const slides=[
  {src:'assets/noble-scent-crimson.png',label:'Crimson 540 pheromone body butter'},
  {x:0,y:0,label:'Noble Scent product image'},
  {x:50,y:0,label:'Noble Scent fragrance detail'},
  {x:100,y:0,label:'Noble Scent jar detail'},
  {x:0,y:100,label:'Noble Scent body butter'},
  {x:50,y:100,label:'Noble Scent product image'}
];
const hero=document.querySelector('#hero'),heroFrame=document.querySelector('.hero'),thumbs=document.querySelector('#thumbs');
function renderSlide(index){
  activeSlide=(index+slides.length)%slides.length;const slide=slides[activeSlide];
  hero.alt=`Noble Scent ${slide.label}`;
  if(slide.src){hero.hidden=false;hero.src=slide.src;heroFrame.style.backgroundImage='none'}
  else{hero.hidden=true;heroFrame.style.backgroundImage="url('assets/noble-scent-gallery.png')";heroFrame.style.backgroundSize='300% 200%';heroFrame.style.backgroundPosition=`${slide.x}% ${slide.y}%`}
  document.querySelector('#count').textContent=`${activeSlide+1} / ${slides.length}`;
  thumbs.querySelectorAll('.thumb').forEach((thumb,i)=>thumb.classList.toggle('active',i===activeSlide));
}
slides.forEach((slide,i)=>{
  const button=document.createElement('button');button.type='button';button.className='thumb'+(i===0?' active':'');button.setAttribute('aria-label',`View image ${i+1}`);
  if(slide.src)button.innerHTML=`<img src="${slide.src}" alt="">`;
  else{const crop=document.createElement('span');crop.className='thumb-crop';crop.style.backgroundImage="url('assets/noble-scent-gallery.png')";crop.style.backgroundSize='300% 200%';crop.style.backgroundPosition=`${slide.x}% ${slide.y}%`;button.append(crop)}
  button.addEventListener('click',()=>renderSlide(i));thumbs.append(button);
});
document.querySelector('.prev').addEventListener('click',()=>renderSlide(activeSlide-1));
document.querySelector('.next').addEventListener('click',()=>renderSlide(activeSlide+1));

function makeCart(){
  const drawer=document.querySelector('#cartDrawer');
  const activeKit=cartKits[cartKits.length-1];
  const checkoutUrl=activeKit?checkoutUrlFor(activeKit):'';
  const quantity=cartKits.reduce((sum,kit)=>sum+kit.tier,0);
  const original=quantity*49,total=quantity*27,discount=quantity*22;
  const lineItems=cartKits.flatMap(kit=>kit.scents.map((idx,index)=>`<div class="cart-line cart-product"><img src="assets/noble-scent-crimson.png" alt=""><div class="cart-line-copy"><b>${scents[idx].name}</b><small>140g / 5oz · Jar ${index+1}${kit.tier>1?` of ${kit.tier}`:''}</small><span class="cart-quantity"><button disabled aria-label="Decrease quantity">−</button><b>1</b><button disabled aria-label="Increase quantity">+</button></span></div><div class="cart-line-price"><s>$49.00</s><b>$27.00</b></div></div>`)).join('');
  const gifts=cartKits.reduce((count,kit)=>count+(kit.tier===3?3:kit.tier===2?1:0),0);
  const giftMarkup=gifts?`<div class="cart-line cart-gift"><div class="cart-line-copy"><span class="gift-tag">FREE GIFT</span><b>${gifts===3?'3 gifts unlocked':'1 gift unlocked'}</b><small>Store Credit · Mystery Gift · FREE Shipping</small></div><div class="cart-line-price"><b>FREE</b></div></div>`:'';
  drawer.innerHTML=`<div class="cart-panel"><div class="cart-head"><h2>♧ &nbsp; Your cart <span>${quantity}</span></h2><button class="cart-close" aria-label="Close cart">×</button></div>${quantity?`<div class="cart-promise">● &nbsp; Checkout now to keep your order</div><div class="shipping-progress unlocked">✓ &nbsp; FREE SHIPPING UNLOCKED</div><div class="cart-lines">${lineItems}${giftMarkup}</div><div class="cart-summary"><h3>Order summary</h3><div><span>Original price</span><b>${money(original)}</b></div><div class="discount"><span>Discount</span><b>−${money(discount)}</b></div><div class="green"><span>Shipping</span><b>FREE</b></div><div class="cart-final"><span>Final price</span><b>${money(total)}</b></div><div class="cart-total"><span>Total <small>(${quantity} items)</small></span><b>${money(total)}</b></div></div><div class="cart-checkout-wrap"><button class="cart-checkout" id="cartCheckout">♙ &nbsp; CHECKOUT SECURELY <small>♧ 30-Day Money-Back Guarantee</small></button><div class="payment-marks">VISA　●●　MC　 AMEX　 DISCOVER　 Pay　 G Pay</div></div>`:'<div class="cart-empty">Your cart is empty.</div>'}</div>`;
  drawer.querySelector('.cart-close').addEventListener('click',closeCart);
  const checkout=drawer.querySelector('#cartCheckout');
  if(checkout)checkout.addEventListener('click',()=>window.location.assign(checkoutUrl));
}
function openCart(){makeCart();document.querySelector('#cartDrawer').classList.add('open');document.querySelector('#cartDrawer').setAttribute('aria-hidden','false');document.querySelector('.cart-shade').classList.add('show')}
function closeCart(){const drawer=document.querySelector('#cartDrawer');if(!drawer)return;drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true');document.querySelector('.cart-shade').classList.remove('show')}
function addToCart(n=tier){
  cartKits=[{tier:n,scents:scentByJar.slice(0,n)}];cartItems=n;document.querySelector('#cartCount').textContent=cartItems;
  makeCart();openCart();
  const toast=document.querySelector('#toast');toast.querySelector('span').textContent=n===3?'3 jars + 3 gifts':`${n} jar${n===1?'':'s'}`;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2600);
}
document.querySelector('#openCart').addEventListener('click',openCart);
document.querySelector('#add').addEventListener('click',()=>addToCart());
document.querySelector('#stickyAdd').addEventListener('click',()=>addToCart());
document.querySelector('#addFinal').addEventListener('click',()=>{tier=3;renderBundles();addToCart(3)});
document.querySelector('.cart-drawer').insertAdjacentHTML('afterend','<div class="cart-shade" aria-hidden="true"></div>');
document.querySelector('.cart-shade').addEventListener('click',closeCart);

function updateCountdown(){
  const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(new Date());
  const time=Object.fromEntries(parts.map(part=>[part.type,part.value]));
  const remaining=86399-(Number(time.hour)*3600+Number(time.minute)*60+Number(time.second));
  document.querySelector('#countdownHours').textContent=String(Math.floor(remaining/3600)).padStart(2,'0');
  document.querySelector('#countdownMinutes').textContent=String(Math.floor((remaining%3600)/60)).padStart(2,'0');
  document.querySelector('#countdownSeconds').textContent=String(remaining%60).padStart(2,'0');
  document.querySelector('#deliveryDate').textContent=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'long',month:'short',day:'numeric'}).format(new Date());
}
renderBundles();renderSlide(0);updateCountdown();setInterval(updateCountdown,1000);
