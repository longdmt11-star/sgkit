/* Singapore English Kit – service worker: lưu toàn bộ app để chạy không cần mạng.
   Đổi VERSION mỗi lần sửa nội dung để iPhone tải bản mới. */
const VERSION="sgkit-v1.0.0";
const FILES=["./","index.html","app.js","data.js","manifest.webmanifest","fonts/fonts.css",
"fonts/bvp-400-latin.woff2","fonts/bvp-400-latin-ext.woff2","fonts/bvp-400-vietnamese.woff2",
"fonts/bvp-600-latin.woff2","fonts/bvp-600-latin-ext.woff2","fonts/bvp-600-vietnamese.woff2",
"fonts/bvp-800-latin.woff2","fonts/bvp-800-latin-ext.woff2","fonts/bvp-800-vietnamese.woff2",
"icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("message",e=>{if(e.data==="skip")self.skipWaiting()});
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  if(r.mode==="navigate"){
    // mạng trước (lấy bản mới), mất mạng thì dùng bản đã lưu
    e.respondWith(fetch(r).catch(()=>caches.match("index.html",{ignoreSearch:true})));
    return;
  }
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r)));
});
