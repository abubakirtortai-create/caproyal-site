// Заказ с сайта → CRM: номер заказа и рекламная метка. Имя, телефон и другие личные данные не собираем.
// Если CRM недоступна, магазин работает как обычно.
window.CRCRM=(()=>{
 const URL_='https://caproyal-crm.147.15.149.238.sslip.io/hook/site';
 const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
 // метка из рекламной ссылки живёт 30 дней
 const q=new URLSearchParams(location.search);
 if(q.get('utm_source')||q.get('fbclid'))set('cr2_utm',{t:Date.now(),source:q.get('utm_source')||'',campaign:q.get('utm_campaign')||'',content:q.get('utm_content')||'',fbclid:!!q.get('fbclid')});
 let mem=null;
 // один номер на сутки: повторный клик обновляет тот же заказ
 const code=()=>{
  let o=mem||get('cr2_order');
  if(!o||!/^CR-[A-Z0-9]{5}$/.test(o.n)||Date.now()-o.t>864e5){
   const a='23456789ABCDEFGHJKMNPQRSTUVWXYZ',r=crypto.getRandomValues(new Uint32Array(5));
   o={n:'CR-'+[...r].map(x=>a[x%a.length]).join(''),t:Date.now()};set('cr2_order',o);
  }
  mem=o;return o.n;
 };
 const send=(items,city)=>{try{
  const u=get('cr2_utm'),utm=u&&Date.now()-u.t<2592e6?{source:u.source,campaign:u.campaign,content:u.content,fbclid:u.fbclid}:{};
  fetch(URL_,{method:'POST',mode:'no-cors',keepalive:true,credentials:'omit',headers:{'Content-Type':'text/plain'},body:JSON.stringify({order:code(),city,items,utm})}).catch(()=>{});
 }catch(e){}};
 return{code,send};
})();
