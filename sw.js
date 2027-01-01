const PREFIX='delivery-log-'
const CACHE_NAME=PREFIX+'10b4a59fa7635c9c'
const FILES=[["assets/AnalysisView-BxXXDot5.js","assets/HistoryView-CQa-Kynl.js","assets/OrderView-CBA0gISR.js","assets/SettingsView-CfTi4bCl.js","assets/charts-C422etXP.js","assets/index-Ca8YTPZc.js","assets/index-Ckm4kqRS.css","assets/maps-BE5d-M6Z.js","assets/maps-CIGW-MKW.css","icon-192.png","icon-512.png","index.html","manifest.json"]].flat()
const root=self.registration.scope
const shell=new URL('index.html',root).href
const assets=new Set(FILES.map(file=>new URL(file,root).href))

self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(
    [...assets].map(url=>new Request(url,{cache:'reload'}))
  )))
})
// Wait for the previous version's tabs to close before retiring its assets.
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(
    keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE_NAME).map(key=>caches.delete(key))
  )))
})
self.addEventListener('fetch',event=>{
  const req=event.request
  if(req.method!=='GET'||!req.url.startsWith(root))return
  const key=req.mode==='navigate'?shell:req.url
  if(!assets.has(key))return
  event.respondWith(caches.open(CACHE_NAME).then(async cache=>(await cache.match(key))||fetch(req)))
})
