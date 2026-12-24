/* 한 번 연 페이지와 본 지도를 저장해서, 전화가 안 터지는 곳에서도 열리게 한다 */
const C='jt-2',FILES=['./', 'index.html', 'camping.html', 'geo.js', 'sync.js', 'manifest.json', 'blackrock.jpg', 'cholla.jpg', 'hidden.jpg', 'jumbo.jpg', 'keys.jpg', 'lax.jpg', 'levitated.jpg', 'map-base.jpg', 'map-la.jpg', 'map-park.jpg', 'map-wide.jpg', 'purifoy.jpg', 'skull.jpg'],LIB=/cdnjs\.cloudflare\.com|gstatic\.com|googleapis\.com\/css/,MAP=/tile\.openstreetmap\.org|World_Imagery/;
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('jt-')&&x!=C&&x!='jt-map').map(x=>caches.delete(x)))).then(()=>clients.claim())));
const save=async(n,r,s)=>{if(s.ok||s.type=='opaque')(await caches.open(n)).put(r,s.clone());return s};
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;
 if(u.origin==location.origin)e.respondWith(fetch(r).then(s=>save(C,r,s)).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./'))));
 else if(MAP.test(r.url)||LIB.test(r.url))e.respondWith(caches.match(r).then(m=>m||fetch(r).then(s=>save(MAP.test(r.url)?'jt-map':C,r,s))))});
