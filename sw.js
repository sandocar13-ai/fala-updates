const release="1.6.3-52d1b8596fdb1d3f78601a074e0acf4c9a1898d63e0850de7965ff46a140e5cb", assets={"01_FALA_Plan.pdf": "98053b6bc27f9e957215cdc5c6bf6ba74732f163ac3188da0dd5c24cc64fd307", "02_FALA_Malla.pdf": "78bce65041d4623715ccfec75a8afd87eba218e3406aaa399bf21047a9fc1e99", "03_FALA_Libro_1.pdf": "e3846182410a75582392c06fb4d886c66952fe3dc8f364b54a6c8f61727b4e07", "04_FALA_Cuaderno_1.pdf": "7552035df184ce9235d8ca2b0f0da238b0c9780f79ad4b8bee1cd714cc1069ec", "app.webmanifest": "34d9c65b0a3352497d40cb8b5711949efba8b9ec631ed6670f95989ba65367ad", "fala-app.js": "b4798eb6e44bd7bc5d066e1fc0d6a9b03ec4d6acb93bf1b49ee5b5b651bbedc1", "fala-boot.js": "afb1d398d9f27eb9ab4106c26830f4040c726251ec620fe8785eef20c0ed4721", "favicon.svg": "e6d2e59b7b5bbb0342e0fb496dfc262decbfe4426bbb7b047aec8d467d1dc6f7", "icon180.png": "b530feaeef6dea7ced9fe5ddd58d14796e90f4db138d5ea46c2f165b758c846a", "icon192.png": "8edc05d12ce4e57e19f260e3c7b326f1a69e9e3dd7dfcb76a803e700e5e37d9e", "icon512.png": "66362b8d8afc59de5ff00c643f696d2a2eeab8ea95ebb51a4191c6ade81d2276", "index.html": "3160cb8b9ffc1417f8f1492eef5b4ac8f312ca1bb224644a0dfa955d2dcdb3ac", "pages.js": "e27be217309517da4ca793611045d8767f707024ffb64de01e17864e5ea6b5e3", "rio.svg": "9d24b37af669d1362453988e5693fa29f3d6020dee356bed9eb700bd225056d3"}
async function audioRange(saved,range){
 if(!range)return saved
 const data=await saved.arrayBuffer(),size=data.byteLength,m=/^bytes=(\d*)-(\d*)$/.exec(range)
 if(!m||(!m[1]&&!m[2]))return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}})
 let a=m[1]?Number(m[1]):Math.max(0,size-Number(m[2])),b=m[1]&&m[2]?Math.min(size-1,Number(m[2])):size-1
 if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||a>=size||b<a)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}})
 return new Response(data.slice(a,b+1),{status:206,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Range':'bytes '+a+'-'+b+'/'+size,'Content-Length':String(b-a+1)}})
}
// assets and release are embedded at packaging time.
const scope = self.registration.scope
const prefix = 'fala-shell:' + scope + ':'
const current = prefix + release
const absolute = file => new URL(file, scope).href

async function verified(file) {
  const response = await fetch(absolute(file), {cache:'no-store', redirect:'error'})
  if (response.status !== 200) throw Error(file)
  const digest = await crypto.subtle.digest('SHA-256', await response.clone().arrayBuffer())
  const hash = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2,'0')).join('')
  if (hash !== assets[file]) throw Error('Integridad de ' + file)
  return response
}
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(current)
  for (const file of Object.keys(assets)) {
    if (!file.endsWith('.pdf')) await cache.put(absolute(file), await verified(file))
  }
})()))

// The browser waits for all old clients to close before activating.
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (key.startsWith(prefix) && key !== current) await caches.delete(key)
  }
  await self.clients.claim()
})()))

async function serve(file, request) {
  const url = absolute(file)
  if (file.startsWith('voz/')) {
    const saved = await caches.match(url, {cacheName:'fala-pages-voices',ignoreVary:true})
    return saved ? audioRange(saved, request.headers.get('Range')) : fetch(request)
  }
  if (file.endsWith('.pdf')) {
    const pointer = await caches.match(absolute('__fala_course_snapshot__'), {cacheName:'fala-pages-meta'})
    if (pointer) {
      const {name} = await pointer.json()
      if (/^fala-pages-snapshot-\d+$/.test(name)) {
        const saved = await caches.match(url,{cacheName:name,ignoreVary:true})
        if (saved) return saved
      }
    }
    return fetch(request)
  }
  return await caches.match(url,{cacheName:current,ignoreVary:true}) || verified(file)
}
self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return
  const url = new URL(request.url)
  if (url.search && request.mode !== 'navigate') return
  url.search = ''
  const file = url.href.slice(scope.length) || 'index.html'
  if (Object.hasOwn(assets,file) || /^voz\/\d+\.mp3$/.test(file)) {
    event.respondWith(serve(file, request))
  }
})
