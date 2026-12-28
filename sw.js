/* Keeps the last copy, still encrypted, on the phone: used when there is no connection, or when it takes over 2 seconds. */
const files=['./','books.bin','icon-180.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open('home-ledger').then(c=>c.addAll(files)))});
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(registration.scope))return;
 e.respondWith((async()=>{
  const c=await caches.open('home-ledger'),old=await c.match(e.request.url.split('#')[0]);
  const fresh=fetch(e.request).then(async r=>{if(r.ok)await c.put(e.request.url.split('#')[0],r.clone());return r.ok||!old?r:old});
  e.waitUntil(fresh.catch(()=>{}));
  return old?Promise.race([fresh.catch(()=>old),new Promise(r=>setTimeout(r,2000,old))]):fresh})())});
