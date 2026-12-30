// FALA_BOOT_V1 · FALA_CACHE_RELEASE_43
window.FALA_GOOGLE_CLIENT_ID="358645990536-cs34uo3lc8rulh7kdt2qjj59qvmbt9fc.apps.googleusercontent.com";
// Append-only progress synchronization; immutable commits and explicit conflict handling.
(()=>{'use strict';
const KIND='fala-personal-cloud-v1',TYPE='progress-sync-v1';
const hex=(s,n)=>typeof s==='string'&&s.length===n&&/^[a-f0-9]+$/.test(s);
const validAccount=s=>typeof s==='string'&&s.length>0&&s.length<=200;
const hash=async value=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))),x=>x.toString(16).padStart(2,'0')).join('');
const uuid=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
const shape=r=>!!r&&r.schema===1&&Number.isSafeInteger(r.revision)&&r.revision>=0&&r.data&&typeof r.data==='object'&&!Array.isArray(r.data)&&Object.values(r.data).every(v=>typeof v==='string');
async function dataHash(record){if(!shape(record))throw Error('Progreso no válido.');return hash(JSON.stringify(Object.fromEntries(Object.keys(record.data).sort().map(k=>[k,record.data[k]]))))}
function validLink(l){return !!l&&l.schema===1&&validAccount(l.account)&&hex(l.series,32)&&hex(l.base,64)&&hex(l.dataHash,64)}
async function build(series,parent,snapshot){if(!hex(series,32)||parent!==null&&!hex(parent,64)||typeof snapshot.name!=='string'||snapshot.name.length<1||snapshot.name.length>60||!shape(snapshot.record))throw Error('Datos de sincronización no válidos.');
 const payload={minimumSchema:9,series,parent,name:snapshot.name,record:snapshot.record,dataHash:await dataHash(snapshot.record),createdAt:new Date().toISOString()};
 return {schema:9,kind:KIND,payload,sha256:await hash(JSON.stringify(payload))}}
async function parse(raw){if(typeof raw!=='string'||raw.length>9_000_000)throw Error('Copia de nube demasiado grande.');const c=JSON.parse(raw),p=c.payload;
 if(![6,7,8,9].includes(c.schema)||p?.minimumSchema>9)throw Error('Actualiza FALA para abrir esta versión de nube. Puedes continuar sin conexión.')
 if((c.schema>=7?p?.minimumSchema!==c.schema:p?.minimumSchema!=null)||c.kind!==KIND||!p||!hex(p.series,32)||p.parent!==null&&!hex(p.parent,64)||typeof p.name!=='string'||p.name.length<1||p.name.length>60||!shape(p.record)||!Number.isFinite(Date.parse(p.createdAt))||await dataHash(p.record)!==p.dataHash||await hash(JSON.stringify(p))!==c.sha256)throw Error('Copia de nube dañada o incompatible.');return c}
function graph(files,series){
 const map=new Map();
 for(const f of files){const p=f.appProperties||{};if(p.kind!==TYPE||p.series!==series)continue;
  if(!hex(p.commit,64)||p.parent!=='root'&&!hex(p.parent,64)||typeof f.id!=='string'||!/^[A-Za-z0-9_-]+$/.test(f.id))throw Error('Índice de nube no válido.');
  const prior=map.get(p.commit);if(prior){if(prior.appProperties.parent!==p.parent||prior.appProperties.sha256!==p.sha256)throw Error('Índice contradictorio.');continue}map.set(p.commit,f);
 }
 if(!map.size)return {map,heads:[],root:null};
 const roots=[...map.values()].filter(f=>f.appProperties.parent==='root');
 if(roots.length!==1)throw Error('Historial de nube incompleto o con múltiples raíces.');
 const parents=new Set();
 for(const f of map.values()){const {commit,parent}=f.appProperties;if(parent!=='root'){if(!map.has(parent)||parent===commit)throw Error('Falta una versión anterior de este historial.');parents.add(parent)}}
 const heads=[...map.values()].filter(f=>!parents.has(f.appProperties.commit));
 for(const f of map.values()){let cursor=f,seen=new Set();while(cursor.appProperties.parent!=='root'){if(seen.has(cursor.appProperties.commit))throw Error('Historial circular.');seen.add(cursor.appProperties.commit);cursor=map.get(cursor.appProperties.parent)}}
 return {map,heads,root:roots[0]}
}
function decision({localHash,baseHash,headHash,baseCommit,headCommit}){if(localHash===headHash)return 'same';if(headCommit===baseCommit&&baseHash===headHash)return 'push';if(localHash===baseHash)return 'pull';return 'conflict'}
// Three-way merge with a verified common base. Deletions and concurrent edits
// to one logical value require explicit recovery as a separate profile.
function integrate(base,local,remote){
 if(!base||!shape(base))throw Error('Referencia no válida.')
 return combineRecords(base.data,local,remote)
}
// No common ancestor for independently created profiles. Only accept disjoint
// or identical units. Keep local plan settings and union daily activity flags.
function combineIndependent(local,remote){
 if(!shape(local)||!shape(remote))throw Error('Perfiles no válidos.')
 return combineRecords(null,local,remote)
}
function combineRecords(ancestor,local,remote){
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
 function combine(b,l,r,special){
  const out=Object.create(null)
  for(const key of [...new Set([...Object.keys(b),...Object.keys(l),...Object.keys(r)])].sort()){
   const [x,y,z]=[b,l,r].map(o=>Object.hasOwn(o,key)?o[key]:undefined)
   if(x!==undefined&&(y===undefined||z===undefined))throw Error('Eliminación concurrente')
   if(same(y,z)||same(z,x))out[key]=y
   else if(same(y,x))out[key]=z
   else if(special)out[key]=special(key,x,y,z)
   else throw Error('Cambios incompatibles')
  }
  return out
 }
 function section(key,x,y,z){
  if(!ancestor&&key==='falaProfile'){
   const a=JSON.parse(y),b=JSON.parse(z),days={...a.days}
   for(const [date,bits] of Object.entries(b.days)){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isSafeInteger(bits)||bits<0||bits>2147483647)throw Error('Actividad incompatible')
    days[date]=(days[date]||0)|bits
   }
   return JSON.stringify({...a,days})
  }
  if(['falaAssessment1','falaSpeaking1','fala01','falaMemory1','falaMed','falaG','falaStories'].includes(key))
   return JSON.stringify(combine(JSON.parse(x||'{}'),JSON.parse(y),JSON.parse(z)))
  if(key!=='falaAnalytics1')throw Error('Revisar '+key)
  const parts=[x,y,z].map(v=>JSON.parse(v||'{"version":1,"records":[]}'))
  if(parts.some(p=>p.version!==1))throw Error('Versión incompatible')
  const rows=parts.map(p=>{
   const events=Object.fromEntries(p.records.map(r=>[r.id,r]))
   if(Object.keys(events).length!==p.records.length)throw Error('Eventos duplicados')
   delete p.records
   return events
  })
  const records=Object.values(combine(...rows)).sort((a,b)=>a.start-b.start||(a.id<b.id?-1:1))
  return JSON.stringify({...combine(...parts),records})
 }
 const data=combine(ancestor||{},local.data,remote.data,section)
 return {schema:1,revision:local.revision+1,data}
}
window.FALA_CLOUD={integrate,combineIndependent,KIND,TYPE,uuid,hash,dataHash,validLink,validAccount,build,parse,graph,decision};
})();

// Explicit Google Drive access. Tokens live only in memory; no network before authorization.
(()=>{'use strict';
const SCOPE='https://www.googleapis.com/auth/drive.appdata',API='https://www.googleapis.com/drive/v3',UPLOAD='https://www.googleapis.com/upload/drive/v3/files',CONFIG='fala-google-client-public-v1',MAX=4_800_000;
const native=window.FALA_NATIVE?.google,web=!window.FALA_NATIVE&&window.isSecureContext;
const validClient=s=>typeof s==='string'&&/^[0-9]+-[A-Za-z0-9_-]+\.apps\.googleusercontent\.com$/.test(s);
let configured=window.FALA_GOOGLE_CLIENT_ID||'',token=null,expires=0,account=null,loaded=false,loading=false,busy=false,epoch=0;
if(web&&!validClient(configured))try{configured=localStorage.getItem(CONFIG)||''}catch{}
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const connected=()=>Boolean(account&&token&&Date.now()<expires);
const deviceKey=()=>CONFIG+':hint:'+window.FALA_PERSONAL?.cloudIdentity?.()
function remembered(){
 try{
  const hint=localStorage.getItem(deviceKey())
  return web&&hint?.length<=254&&/^[^@\s]+@[^@\s]+$/.test(hint)?hint:''
 }catch{return ''}
}
function forget(){try{localStorage.removeItem(deviceKey())}catch{}}
function returning(){try{return localStorage.getItem('fala-authorized')==='yes'}catch{return false}}
function authorized(){
 const identity=account
 window.FALA_PERSONAL?.readCloudLink?.().then(link=>{
  if(link&&account===identity)window.FALA_AUTOSYNC?.authorized()
  if(!link&&account===identity&&document.getElementById("driveCard")?.isConnected&&box())void list()
 }).catch(()=>message('Comprueba el vínculo en configuración avanzada.'))
}
const box=()=>document.getElementById('driveList');
let activationCard=null
const available=()=>Boolean(native||web&&validClient(configured))
const offline=()=>typeof navigator!=='undefined'&&navigator.onLine===false
function refresh(){
 window.FALA_AUTOSYNC?.render?.()
 const card=document.getElementById('driveCard')
 if(!card?.querySelectorAll)return
 const on=connected(),identity=account,find=id=>card.querySelector('#'+id)
 const auto=document.getElementById('autoCard')
 if(auto)auto.hidden=true
 card.dataset.online=String(on)
 card.querySelectorAll('[data-connected]').forEach(el=>el.hidden=on!==(el.dataset.connected==='yes'))
 const connectButton=find('driveConnect')
 connectButton.disabled=offline()||!available()||loading
 connectButton.textContent=loading?'Preparando Google…':returning()?'Reconectar con Google':'Conectar con Google'
 find('driveAccount').textContent=on?identity.label:'Sin conectar'
 find('driveNetwork').textContent=offline()?'Sin conexión. Avances guardados en este dispositivo.':
  !available()?'Google no está disponible en esta instalación. Puedes continuar sin cuenta.':''
 if(!on){
  box()?.replaceChildren()
  delete card.dataset.scanned
  if(identity)find('driveStatus').textContent='Autorización vencida. Conservamos tus cambios.'
  return
 }
 window.FALA_PERSONAL.readCloudLink().then(link=>{
  if(identity!==account||!connected()||!card.isConnected)return
  const match=link?.account===identity.id
  if(auto)auto.hidden=!match
  find('driveSync').textContent=window.FALA_AUTOSYNC?.conflicted?.()?'Revisar diferencias':'Sincronizar ahora'
  find('driveSync').hidden=!match
  find('driveSync').disabled=offline()||busy
  find('driveStart').hidden=!!link||!card.dataset.scanned
  find('driveStart').disabled=offline()||busy
  find('driveStart').textContent=Number(card.dataset.choices)>0?'Guardar como perfil independiente':'Guardar mi perfil actual'
  find('driveResume').hidden=!!link||!!card.dataset.scanned
  find('driveResume').disabled=offline()||busy
  find('driveUnlink').hidden=!match
  find('driveOther').hidden=!link
  find('driveOther').disabled=offline()
  find('driveSave').hidden=!!link&&!match
  find('driveHint').textContent=!link?'Perfil local sin vincular':match?
   'Perfil vinculado · '+(window.FALA_PERSONAL.profileName?.()||'Perfil activo'):
   'Este perfil pertenece a otra cuenta. Cambia de cuenta o abre otro perfil sin mezclar sus datos.'
 }).catch(()=>{find('driveHint').textContent='No se pudo comprobar el vínculo local.'})
}
function openPanel(){
 refresh()
 const card=document.getElementById('driveCard')
 if(connected()&&card?.isConnected){
  const identity=account
  window.FALA_PERSONAL.readCloudLink().then(link=>{
   if(!link&&identity===account&&card.isConnected&&!offline()&&!busy)void list()
  }).catch(()=>message('Comprueba el vínculo local.'))
 }
}
function changeAccount(){
 if(busy||offline())return
 const previous=account
 epoch++;token=null;account=null;expires=0
 forget()
 window.FALA_AUTOSYNC?.invalidate?.()
 box()?.replaceChildren()
 message('Elige la otra cuenta. Tus perfiles se mantienen separados.')
 if(native){
  busy=true
  return native.disconnect().catch(()=>{}).finally(()=>{
   busy=false
   if(document.getElementById('driveCard')?.isConnected)void connect(true)
  })
 }
 if(previous&&loaded)return connect(true)
}
function message(text){
 const e=document.getElementById('driveStatus');
 if(e)e.textContent=text;
 refresh();
}
function panel(){
 if(!native&&!web)return '<article><h2>Google Drive</h2>Abre FALA mediante HTTPS para conectar.</article>';
 const icon='<svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18a5 5 0 0 1-1-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1 0 9M12 21V11m-4 4 4-4 4 4"/></svg>';
 return `<div class="cloudLayout">
 <article id="driveCard" data-online="${connected()}">
 <div class="panelTitle"><span>${icon}</span><h2>Google Drive</h2></div>
 <div id="driveAccount" role="status">${connected()?esc(account.label):'Sin conectar'}</div>
 <p id="driveNetwork" role="status"></p>
 <div data-connected="no">
 <p>Recupera tu perfil o sincroniza el progreso. Las grabaciones se quedan en este dispositivo.</p>
 ${web?'<label><input type="checkbox" id="rememberDrive" onchange="if(!this.checked)FALA_DRIVE.forget()" '+(remembered()?'checked':'')+'> Recordar mi correo en este dispositivo</label>':''}
 <button id="driveConnect" class="cta" onclick="FALA_DRIVE.begin()">Conectar con Google</button></div>
 <div data-connected="yes" hidden>
 <p id="driveHint"></p>
 <button class="cta" id="driveSync" hidden onclick="FALA_DRIVE.sync()">Sincronizar ahora</button>
 <button id="driveResume" hidden onclick="FALA_DRIVE.list()">Buscar perfiles en Drive</button>
 <div id="driveList"></div>
 <button id="driveStart" hidden onclick="FALA_DRIVE.startSync()">Guardar mi perfil actual</button>
 </div>
 <p id="driveStatus" role="status"></p>
 <div data-connected="yes" class="accountActions" hidden>
 <button onclick="FALA_DRIVE.changeAccount()">Cambiar cuenta</button>
 <button onclick="FALA_DRIVE.disconnect()">Desconectar cuenta</button></div>
 <details id="driveConfig" data-connected="yes" hidden><summary>Más opciones</summary>
 <button id="driveOther" hidden onclick="FALA_DRIVE.list()">Abrir otro perfil</button>
 <button id="driveSave" onclick="FALA_DRIVE.save()">Guardar copia independiente</button>
 <button id="driveUnlink" hidden onclick="FALA_DRIVE.unlink()">Desvincular perfil local</button>
 </details></article>${window.FALA_AUTOSYNC?.panel()||''}
 <article><h2>Respaldo del dispositivo</h2>
 <button class="row" onclick="recoveryHome();document.getElementById('saveCompleteZip').click()">Guardar respaldo integral ZIP</button>
 <button onclick="recoveryHome()">Restaurar respaldo</button></article></div>`
}
function begin(){
 if(offline())return message('Sin conexión. Tu progreso está guardado aquí.')
 if(!available())return message('Google no está disponible. Continúa sin cuenta.')
 if(native||loaded)return connect()
 enable(true)
}
function enable(interactive=false){
 activationCard=interactive?document.getElementById('driveCard'):null
 if(!web||!validClient(configured)||loaded||loading||offline())return
 loading=true;refresh()
 const card=document.getElementById('driveCard'),s=document.createElement('script')
 s.src='https://accounts.google.com/gsi/client';s.async=true
 s.onload=()=>{
  loading=false;loaded=true;refresh()
  if(activationCard===card&&card?.isConnected&&typeof navigator!=='undefined'&&navigator.userActivation?.isActive&&!busy&&!connected())connect()
 }
 s.onerror=()=>{loading=false;message('No se pudo cargar Google. Tu progreso sigue guardado aquí.')}
 document.head.append(s)
}
function requireAccount(){if(!token||Date.now()>=expires||!account)throw Error('Autoriza Google nuevamente.');return account}
async function api(uri,options={}){
 if(!token||Date.now()>=expires)throw Error('Autoriza Google nuevamente.');
 const selected=epoch,access=token;if(!uri.startsWith(API+'/')&&!uri.startsWith(UPLOAD+'?'))throw Error('Destino de nube no permitido.');
 const r=await fetch(uri,{...options,...(typeof AbortSignal!=='undefined'&&typeof AbortSignal.timeout==='function'?{signal:AbortSignal.timeout(25000)}:{}),headers:{...(options.headers||{}),Authorization:'Bearer '+access},cache:'no-store',redirect:'error',credentials:'omit'});
 if(selected!==epoch)throw Error('La cuenta cambió durante la operación.');
 if(r.status===403){
  let reason=''
  try{reason=(await r.clone().json()).error?.errors?.[0]?.reason}catch{}
  if(/rateLimitExceeded/i.test(reason))throw syncError('retry','Límite temporal de Drive. Se conserva el progreso.')
  if(reason!=='insufficientPermissions')throw syncError('blocked','Drive denegó el acceso. Revisa los permisos y la cuota.')
 }
 if(r.status===401||r.status===403){token=null;account=null;expires=0;window.FALA_AUTOSYNC?.invalidate?.();refresh();throw syncError('auth','La autorización venció. Vuelve a conectar Google.')}
 if(!r.ok)throw syncError(r.status===429||r.status>=500?'retry':'blocked','Drive no disponible ('+r.status+'). No se modificó el progreso local.');return r
}
async function accept(access,lifetime,selected){
 if(selected!==epoch)return;if(typeof access!=='string'||!access||!Number.isFinite(lifetime)||lifetime<=0)throw Error('No se concedió acceso.');
 token=access;expires=Date.now()+Math.min(lifetime,3600)*1000;window.FALA_AUTOSYNC?.invalidate?.();
 try{const data=await (await api(API+'/about?fields=user(permissionId,emailAddress,displayName)')).json();
  const id=data.user?.permissionId;if(!window.FALA_CLOUD.validAccount(id))throw Error('No se pudo identificar la cuenta de Drive.');
  if(selected!==epoch)return;
  const label=String(data.user.emailAddress||data.user.displayName||'Cuenta de Google').slice(0,200);
  if(web&&document.getElementById('rememberDrive')?.checked&&data.user.emailAddress){
   try{localStorage.setItem(deviceKey(),data.user.emailAddress)}catch{}
  }
  account={id,label};try{localStorage.setItem('fala-authorized','yes')}catch{}if(window.setTimeout)window.setTimeout(refresh,Math.max(0,expires-Date.now()+100));message('Conectado a Google Drive: '+label+'. Verifica que sea tu cuenta antes de sincronizar.');
 }catch(e){token=null;expires=0;account=null;throw e}
}
async function connect(force=false){
 if(busy)return;if(account&&token&&Date.now()<expires)return message('Ya hay una cuenta conectada. Desconecta para cambiar.');
 token=null;account=null;expires=0;
 const selected=++epoch;
 if(native){busy=true;try{message('Abriendo autorización de Google…');const r=await native.authorize();await accept(r.accessToken,2700,selected)}catch(e){message(e.message||'Autorización cancelada.')}finally{busy=false;refresh();if(account)authorized()}return}
 if(!web||!validClient(configured)||!loaded)return message('Preparando Google. Vuelve a pulsar cuando esté listo.');
 busy=true;try{const client=google.accounts.oauth2.initTokenClient({client_id:configured,scope:SCOPE,...(!force&&remembered()?{login_hint:remembered()}:{}),callback:async r=>{if(selected!==epoch)return;try{if(r.error||!r.scope?.split(' ').includes(SCOPE))throw Error('No se concedió el permiso necesario.');await accept(r.access_token,Number(r.expires_in||0),selected)}catch(e){message(e.message)}finally{busy=false;refresh();if(account)authorized()}},error_callback:()=>{if(selected===epoch){busy=false;message('Autorización cerrada o no disponible.')}}});client.requestAccessToken({prompt:force||!returning()?'select_account':''})}catch(e){busy=false;message('No se pudo iniciar autorización.')}
}
async function run(action){if(busy)return;busy=true;try{return await action()}catch(e){message(e.message||'Operación no completada.');return false}finally{busy=false;refresh()}}
async function digestBlob(blob){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await blob.arrayBuffer())),n=>n.toString(16).padStart(2,'0')).join('')}
async function upload(name,body,properties={},beforeSend=()=>{}){
 requireAccount();const blob=new Blob([body],{type:'application/json'});if(blob.size>MAX)throw Error('Copia demasiado grande para la sincronización directa. Usa Respaldo integral y Google Drive desde el selector de archivos.');
 const meta={name,parents:['appDataFolder'],mimeType:'application/json',appProperties:{...properties,sha256:await digestBlob(blob)}};
 const boundary='fala_'+window.FALA_CLOUD.uuid(),multipart=new Blob(['--'+boundary+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+JSON.stringify(meta)+'\r\n--'+boundary+'\r\nContent-Type: application/json\r\n\r\n',blob,'\r\n--'+boundary+'--\r\n']);
 beforeSend();await api(UPLOAD+'?uploadType=multipart&fields=id',{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+boundary},body:multipart})
}
async function files(query=''){
 requireAccount();const all=[];let page=null,rounds=0;
 do{if(++rounds>10)throw syncError('blocked','Hay demasiadas versiones para verificar de forma segura. Conserva las copias y utiliza recuperación manual.');
 const uri=new URL(API+'/files');uri.searchParams.set('spaces','appDataFolder');uri.searchParams.set('pageSize','100');uri.searchParams.set('fields','nextPageToken,files(id,name,appProperties,size,createdTime)');uri.searchParams.set('orderBy','createdTime desc');uri.searchParams.set('q',query?'trashed = false and ('+query+')':'trashed = false');if(page)uri.searchParams.set('pageToken',page);
 const j=await (await api(uri.toString())).json();all.push(...(j.files||[]));page=j.nextPageToken||null
 }while(page);return all
}
async function fetchBody(f,limit=40_000_000){if(!f||!/^[A-Za-z0-9_-]+$/.test(f.id)||Number(f.size)>limit)throw syncError('blocked','Copia no válida o demasiado grande.');const r=await api(API+'/files/'+encodeURIComponent(f.id)+'?alt=media'),blob=await r.blob();if(blob.size>limit||await digestBlob(blob)!==f.appProperties?.sha256)throw syncError('blocked','No coincide la integridad de la copia.');return await blob.text()}
async function save(){return run(async()=>{const a=requireAccount();await upload('FALA-perfil-'+new Date().toISOString()+'.json',JSON.stringify(await window.FALA_PERSONAL.makeBundle()));message('Copia guardada en Drive. Se conservan las anteriores.')})}
function linkFor(a,c){return {schema:1,account:a.id,series:c.payload.series,base:c.sha256,dataHash:c.payload.dataHash}}
const cloudQuery="appProperties has { key='kind' and value='progress-sync-v1' }";
async function seriesFiles(id){return files(cloudQuery+" and appProperties has { key='series' and value='"+id+"' }")}
async function fetchCommit(f){const raw=await fetchBody(f,MAX);let c;try{c=await window.FALA_CLOUD.parse(raw)}catch(e){throw syncError('blocked',e.message||'Copia dañada.')}const p=f.appProperties;if(c.sha256!==p.commit||c.payload.series!==p.series||(c.payload.parent||'root')!==p.parent)throw syncError('blocked','La versión no coincide con su índice.');return c}
async function push(c,beforeSend){await upload('FALA-sync-'+c.payload.series+'-'+c.sha256.slice(0,12)+'.json',JSON.stringify(c),{kind:window.FALA_CLOUD.TYPE,series:c.payload.series,commit:c.sha256,parent:c.payload.parent||'root'},beforeSend)}
async function startSync(){return run(async()=>{const a=requireAccount(),P=window.FALA_PERSONAL;if(await P.readCloudLink())throw Error('Este perfil ya está vinculado.');
 const id=P.cloudIdentity(),C=window.FALA_CLOUD,key='fala-linking:'+id+':'+await C.hash(a.id)
 const pending=localStorage.getItem(key),series=pending||C.uuid()
 if(!/^[0-9a-f]{32}$/.test(series))throw Error('Revisa el vínculo pendiente.')
 const snapshot=await P.cloudSnapshot(),check=()=>P.cloudAssert(id)
 let c
 if(pending){
  const g=C.graph(await seriesFiles(series),series)
  if(g.heads.length){
   if(g.map.size!==1)throw Error('Hay cambios en Drive. Revisa el perfil existente.')
   c=await fetchCommit(g.heads[0])
   if(c.payload.dataHash!==await C.dataHash(snapshot.record))throw Error('La copia ya existe con otros avances. Revisa las diferencias antes de continuar.')
  }
 }
 check()
 if(!c){
  localStorage.setItem(key,series)
  c=await C.build(series,null,snapshot);await push(c,check)
 }
 check();await P.writeCloudLink(linkFor(a,c),id);localStorage.removeItem?.(key);box()?.replaceChildren();window.FALA_AUTOSYNC?.manualResult?.(id,{kind:'push',revision:snapshot.record.revision});window.FALA_AUTOSYNC?.linked();message('Perfil vinculado a '+a.label+'. En otro dispositivo, autoriza la misma cuenta y recupera el perfil de nube.')})}
function syncError(code,message){return Object.assign(Error(message),{code})}
async function silentAccount(expected,check){
 if(account&&token&&Date.now()<expires){if(account.id!==expected)throw syncError('account','Este perfil está vinculado a otra cuenta de Google.');return account}
 if(!native)throw syncError('auth','Autoriza Google desde Mi progreso.');
 check();const selected=++epoch;token=null;account=null;expires=0;
 try{const r=await native.authorize({silent:true});check();await accept(r.accessToken,2700,selected)}
 catch(e){token=null;account=null;expires=0;throw syncError('auth','Autoriza Google desde Mi progreso. No se abrió una ventana automática.')}
 if(!account||account.id!==expected){token=null;account=null;expires=0;throw syncError('account','La cuenta autorizada no coincide con el perfil vinculado.')}
 return account
}
async function syncCore(automatic,allowed=()=>true){
 const P=window.FALA_PERSONAL,C=window.FALA_CLOUD,id=P.cloudIdentity?.();
 const check=()=>{if(automatic&&!allowed())throw syncError('deferred','Sincronización pausada.');if(id)P.cloudAssert(id)};
 check();const link=await P.readCloudLink();check();
 if(!link)throw syncError('unlinked','Vincula este perfil o recupera un perfil de nube primero.');
 const a=automatic?await silentAccount(link.account,check):requireAccount();
 if(link.account!==a.id)throw syncError('account','Este perfil está vinculado a otra cuenta de Google. No se subió ni descargó progreso.');
 check();const snapshot=await P.cloudSnapshot(automatic,id),localHash=await C.dataHash(snapshot.record);check();const entries=await seriesFiles(link.series);let g;try{g=C.graph(entries,link.series)}catch(e){throw syncError('blocked',e.message||'Historial no válido.')}
 check();if(g.heads.length!==1)throw syncError('conflict','Hay ramas simultáneas o falta el historial. No se combina ni se sobrescribe ningún avance. Recupera una copia separada desde Ver copias.');
 const head=await fetchCommit(g.heads[0]),baseFile=g.map.get(link.base);if(!baseFile)throw syncError('blocked','No existe la versión de referencia; conserva las copias locales.');
 const base=link.base===head.sha256?head:await fetchCommit(baseFile);
 if(base.schema>head.schema)throw syncError('blocked','Una versión anterior escribió en esta serie. Actualiza ambos dispositivos y revisa las copias.')
 if(base.payload.dataHash!==link.dataHash)throw syncError('blocked','No coincide la versión local de referencia.');
 check();const action=C.decision({localHash,baseHash:link.dataHash,headHash:head.payload.dataHash,baseCommit:link.base,headCommit:head.sha256});
 if(action==='same'){if(link.base!==head.sha256)await P.writeCloudLink(linkFor(a,head),id);message('Sincronizado. No hay diferencias de progreso.');return {kind:'same',revision:snapshot.record.revision}}
 if(action==='conflict'&&!automatic&&window.validatePortableRecord){
  const remote=head.payload.record,local=snapshot.record
  const changes=Object.keys({...local.data,...remote.data}).filter(k=>local.data[k]!==remote.data[k])
  let merged
  try{
   const candidate=C.integrate(base.payload.record,local,remote)
   if([local,remote,candidate].every(r=>window.validatePortableRecord(r.data)))merged=candidate
  }catch{}
  if(merged&&confirm('Hay diferencias en '+changes.length+' secciones compatibles. ¿Integrar los avances en este dispositivo? Se conservará un punto previo. Sincroniza después para subir el resultado.')){
   check()
   const applied=await P.applyIntegration(base.payload.record,remote,linkFor(a,head),localHash,await C.dataHash(merged))
   return {kind:applied?'deferred':'conflict'}
  }
  const out=box()
  if(out){out.replaceChildren();button(out,'Conservar la versión remota como otro perfil',()=>restoreHead(g.heads[0],false))}
 }
 if(action==='conflict')throw syncError('conflict','Ambos dispositivos tienen cambios. Se conserva todo. Recupera la copia de nube como perfil adicional y elige cuál seguir.');
 if(action==='push'){
  if(automatic&&g.map.size>=900)throw syncError('blocked','El historial de nube está cerca del límite. Exporta una copia integral y revisa el vínculo antes de continuar. No se borró nada.');

  const c=await C.build(link.series,head.sha256,snapshot);check();await push(c,check);
  // A sent upload cannot be cancelled. Record its acknowledgement for the original profile only, even if AutoSync was paused meanwhile.
  if(id)P.cloudAssert(id);await P.writeCloudLink(linkFor(a,c),id);
  message('Nueva versión guardada. Las versiones anteriores permanecen en Drive.');return {kind:'push',revision:snapshot.record.revision}
 }
 if(automatic){message('Hay progreso remoto. En Mi progreso, pulsa Sincronizar ahora para revisarlo y aplicarlo cuando termines de estudiar.');return {kind:'remote'}}

 check();const applied=await P.applyCloud(head.payload,linkFor(a,head),localHash);message(applied?'Progreso actualizado.':'No se aplicó la actualización.');return {kind:applied?'pulled':'remote'}
}
async function sync(){
 if(busy)return message('Hay una operación de Google en curso.');
 const id=window.FALA_PERSONAL.cloudIdentity?.();return run(async()=>{
  try{const r=await syncCore(false);window.FALA_AUTOSYNC?.manualResult(id,r);return r}
  catch(e){window.FALA_AUTOSYNC?.manualResult(id,{kind:e.code||'retry'});throw e}
 })
}
async function autoSync(allowed){
 if(busy)return {kind:'deferred'};
 busy=true;try{return await syncCore(true,allowed)}
 catch(e){message(e.message||'Sincronización pendiente.');return {kind:e.code||'retry'}}
 finally{busy=false;refresh()}
}
function hasStudy(record){
 try{
  for(const [key,raw] of Object.entries(record.data)){
   if(['falaAnalyticsMode','falaAccountProfile'].includes(key))continue
   const v=JSON.parse(raw)
   if(key==='falaProfile'){if(v.last>=0||Object.keys(v.days||{}).length)return true;continue}
   if(['fala01','falaG','falaMed','falaStories','falaMemory1','falaTests'].includes(key)){
    if(Object.keys(v).length)return true
   }else if(v?.records?.length||v?.attempts?.length||v?.rounds?.length||v?.draft||
     ['items','review','pron'].some(k=>Object.keys(v?.[k]||{}).length))return true
  }
  return false
 }catch{return true}
}
async function restoreHead(f,attach,merge=false){return run(async()=>{
 const a=requireAccount(),P=window.FALA_PERSONAL,C=window.FALA_CLOUD,c=await fetchCommit(f)
 const id=P.cloudIdentity(),existing=attach&&await P.linkedProfile?.(a.id,c.payload.series)
 if(existing){
  if(existing.id===id)return message('Ya estás en este perfil. Usa Sincronizar ahora.')
  if(window.hasActivePractice?.())throw Error('Termina la práctica para cambiar de perfil.')
  await P.switchProfile(existing.id);return
 }
 const current=await P.cloudSnapshot(true,id),localHash=await C.dataHash(current.record)
 const link=await P.readCloudLink()
 const pendingKey='fala-linking:'+id+':'+await C.hash(a.id)
 if(attach&&!link&&localHash===c.payload.dataHash&&hasStudy(current.record)){
  P.cloudAssert(id)
  await P.writeCloudLink(linkFor(a,c),id)
  localStorage.removeItem?.(pendingKey)
  box()?.replaceChildren()
  window.FALA_AUTOSYNC?.manualResult?.(id,{kind:'same',revision:current.record.revision})
  window.FALA_AUTOSYNC?.linked()
  return message('Perfil vinculado sin duplicar tu progreso.')
 }
 if(merge){
  if(link||!attach)throw Error('El vínculo cambió. Vuelve a buscar tus perfiles.')
  const merged=C.combineIndependent(current.record,c.payload.record)
  if(!window.validatePortableRecord?.(merged.data))throw Error('Avances incompatibles. Abre una copia separada.')
  const preview=await C.dataHash(merged)
  if(!confirm('Este dispositivo · '+progressLabel(current.record)+'\nDrive · '+progressLabel(c.payload.record)+'\nResultado · '+progressLabel(merged)+'\n¿Integrar con '+c.payload.name+'? Se conservarán tus preferencias, grabaciones y un punto previo.'))return
  P.cloudAssert(id)
  if(await P.readCloudLink())throw Error('El perfil ya está vinculado.')
  return P.applyIntegration(null,c.payload.record,linkFor(a,c),localHash,preview)
 }
 if(window.hasActivePractice?.())throw Error('Termina la práctica para cambiar de perfil.')
 P.cloudAssert(id)
 const ok=await P.restoreCloud(c.payload,attach?linkFor(a,c):null)
 message(ok?'Perfil recuperado.':'El perfil original se conserva.')
})}
async function download(f,restore=false){return run(async()=>{requireAccount();const raw=await fetchBody(f);if(restore){const ok=await window.FALA_PERSONAL.restoreBundleText(raw);message(ok?'Perfil recuperado.':'Recuperación no completada.');return}const a=document.createElement('a'),u=URL.createObjectURL(new Blob([raw],{type:'application/json'}));a.href=u;a.download='FALA-respaldo-drive.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);message('Descarga solicitada. Comprueba el archivo.')})}
function button(parent,label,action){const b=document.createElement('button');b.textContent=label;b.onclick=action;parent.append(b)}
function progressLabel(record){
 try{
  const lessons=Object.values(JSON.parse(record.data.fala01||'{}')).filter(l=>l.done).length
  const cards=Object.keys(JSON.parse(record.data.falaMemory1||'{}')).length
  return lessons+' sesiones · '+cards+' tarjetas vistas'
 }catch{return 'Progreso sin verificar'}
}
async function list(){return run(async()=>{
 const a=requireAccount(),P=window.FALA_PERSONAL,C=window.FALA_CLOUD,id=P.cloudIdentity()
 const out=box(),card=document.getElementById('driveCard')
 if(!out)return
 out.replaceChildren()
 if(card?.dataset)delete card.dataset.scanned
 message('Buscando perfiles en Drive…')
 const link=await P.readCloudLink(),local=await P.cloudSnapshot(true,id),all=await files()
 const studied=hasStudy(local.record)
 const series=[...new Set(all.filter(f=>f.appProperties?.kind===C.TYPE&&/^[a-f0-9]{32}$/.test(f.appProperties.series)).map(f=>f.appProperties.series))]
 let count=0,errors=0
 for(const seriesId of series){
  if(link?.account===a.id&&link.series===seriesId)continue
  if(out.isConnected===false||account!==a)return
  try{
   const existing=await P.linkedProfile?.(a.id,seriesId)
   if(existing){
    button(out,'Abrir perfil local · '+existing.name,()=>run(async()=>{
     if(requireAccount()!==a||window.hasActivePractice?.())return
     if((await P.readCloudLink(existing.id))?.series===seriesId)await P.switchProfile(existing.id)
    }))
    count++;continue
   }
   const graph=C.graph(all,seriesId)
   for(const f of graph.heads){
    const c=await fetchCommit(f),remote=c.payload.record,single=graph.heads.length===1
    const label=c.payload.name+' · '+c.payload.createdAt.slice(0,10)+' · '+progressLabel(remote)
    const same=single&&!link&&studied&&await C.dataHash(local.record)===c.payload.dataHash
    let compatible=false
    if(single&&!link&&studied&&!same&&hasStudy(remote)&&window.validatePortableRecord){
     try{compatible=window.validatePortableRecord(C.combineIndependent(local.record,remote).data)}catch{}
    }
    if(compatible)button(out,'Integrar avances · '+label,()=>restoreHead(f,true,true))
    button(out,(same?'Vincular sin duplicar ':!single?'Abrir rama separada · ':!studied?'Continuar con ':compatible?'Abrir por separado · ':'Recuperar ')+label,()=>restoreHead(f,single))
    count++
   }
  }catch{errors++}
 }
 if(account!==a||out.isConnected===false)return
 for(const f of all.filter(f=>!f.appProperties?.kind&&typeof f.name==='string')){
  const more=document.createElement('details'),summary=document.createElement('summary')
  summary.textContent='Copia independiente · '+f.name;more.append(summary)
  button(more,'Descargar',()=>download(f))
  if(f.name.startsWith('FALA-perfil-'))button(more,'Recuperar como nuevo perfil',()=>download(f,true))
  out.append(more)
 }
 if(card?.dataset&&!errors){card.dataset.scanned='yes';card.dataset.choices=String(count)}
 const text=errors?'No se pudieron verificar todos los perfiles. Actualiza FALA o reintenta antes de crear otro.':
  count?(studied?'Local · '+progressLabel(local.record)+'. Puedes abrir una copia sin sustituir tu avance.':
  count===1?'Continúa con tu perfil de Drive.':'Elige el perfil con el que quieres continuar.'):
  link?'No hay otros perfiles en esta cuenta.':'Nube vacía en '+a.label+'. Guarda tu perfil actual para comenzar.'
 message(text)
})}
async function unlink(){return run(async()=>{if(!confirm('¿Desvincular este perfil? No se borrarán datos locales ni archivos de Google.'))return;await window.FALA_PERSONAL.unlinkCloud();window.FALA_AUTOSYNC?.disable();message('Perfil desvinculado. Su progreso y copias siguen intactos.')})}
async function disconnect(){if(busy)return message('Espera a que termine la operación de Google. Si la autorización no responde, cierra y vuelve a abrir FALA.');forget();window.FALA_AUTOSYNC?.invalidate?.();window.FALA_AUTOSYNC?.disable();try{localStorage.removeItem('fala-authorized')}catch{}const old=token;epoch++;token=null;expires=0;account=null;busy=false;box()?.replaceChildren();try{if(native)await native.disconnect();else if(old&&loaded)google.accounts.oauth2.revoke(old,()=>{})}catch{}message('Desconectado. No se borraron archivos. Para revocar completamente el permiso usa las conexiones de tu cuenta Google.')}
window.addEventListener?.('offline',refresh)
window.addEventListener?.('online',openPanelIfVisible)
function openPanelIfVisible(){if(document.getElementById('driveCard'))openPanel();else refresh()}
window.FALA_DRIVE={available,openPanel,changeAccount,forget,matches:id=>connected()&&account.id===id,connected,returning,refresh,begin,panel,enable,connect,save,list,download,disconnect,startSync,sync,autoSync,unlink};
})();

// Local voice library: media stays outside the educational JSON and never uploads automatically.
(()=>{'use strict';
const DB='fala-personal-voice-v1',STORE='takes',MAX_SIZE=6_000_000,MAX_BYTES=64_000_000,MAX_COUNT=100;
const validProfile=id=>typeof id==='string'&&/^(primary|[a-f0-9]{32})$/.test(id);
const validId=id=>typeof id==='string'&&/^[a-f0-9]{32}$/.test(id);
const mimeType=type=>({ 'audio/webm':'webm','audio/ogg':'ogg','audio/mp4':'m4a','audio/wav':'wav','audio/mpeg':'mp3' })[String(type).split(';')[0].toLowerCase()];
let active=null,opening=null,pending=new Set(),urls=[],renderToken=0,exporting=false;
const uuid=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
const safeText=(s,n)=>String(s??'').replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,n);
function setProfile(id){if(!validProfile(id)||active&&active!==id)throw Error('Perfil de voz no válido');active=id}
function open(){if(!opening)opening=new Promise((resolve,reject)=>{const req=indexedDB.open(DB,1);req.onupgradeneeded=()=>{const store=req.result.createObjectStore(STORE,{keyPath:['profile','id']});store.createIndex('profile','profile')};req.onsuccess=()=>{const db=req.result;db.onversionchange=()=>{db.close();opening=null};resolve(db)};req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error('Cierra las otras pestañas de FALA.'))}).catch(e=>{opening=null;throw e});return opening}
const request=req=>new Promise((resolve,reject)=>{req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)});
const completed=tx=>new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error||Error('No se pudo guardar'));tx.onabort=()=>reject(tx.error||Error('Operación cancelada'))});
function checkProfile(profile){if(!validProfile(profile)||profile!==active)throw Error('Perfil no disponible')}
function checkTake(t){if((t.note!==undefined&&(typeof t.note!=="string"||t.note.length>160))||!validId(t.id)||!Number.isSafeInteger(t.createdAt)||t.createdAt<0||t.createdAt>8640000000000000||!Number.isFinite(t.durationMs)||t.durationMs<0||t.durationMs>120000||typeof t.context!=='string'||!t.context||t.context.length>120||typeof t.group!=='string'||t.group.length>160||!mimeType(t.blob?.type)||!(t.blob instanceof Blob)||t.blob.size<1||t.blob.size>MAX_SIZE)throw Error('Grabación no válida o demasiado grande.');return t}
function remember(p){pending.add(p);p.then(()=>pending.delete(p),()=>pending.delete(p));return p}
async function flush(){await Promise.allSettled([...pending])}
async function writeTake(profile,t){
 checkProfile(profile);checkTake(t);const db=await open(),tx=db.transaction(STORE,'readwrite'),done=completed(tx),store=tx.objectStore(STORE);
 // Check and insert in the same transaction, including concurrent tabs.
 let failure=null;const scan=store.index('profile').getAll(profile);
 scan.onsuccess=()=>{const rows=scan.result;if(rows.some(x=>x.id===t.id)||rows.length>=MAX_COUNT||rows.reduce((n,x)=>n+x.blob.size,0)+t.blob.size>MAX_BYTES){failure=Error(rows.some(x=>x.id===t.id)?'La toma ya existe.':'Historial lleno. Respalda y elimina tomas que ya no necesitas.');tx.abort();return}store.add({...t,profile})};
 try{await done}catch(e){throw failure||e}return t.id
}
function createTake(blob,details={}){return {id:uuid(),createdAt:Date.now(),durationMs:Math.min(120000,Math.max(0,Math.round(details.durationMs||0))),context:safeText(details.context,120)||'Práctica oral',group:safeText(details.group,160)||'oral',interrupted:!!details.interrupted,blob}}
function save(blob,details={}){return remember(writeTake(active,createTake(blob,details)))}
async function list(){checkProfile(active);return listForCheckpoint(active)}
async function listForCheckpoint(profile){if(!validProfile(profile))throw Error("Perfil inválido");const db=await open(),tx=db.transaction(STORE,'readonly');const rows=await request(tx.objectStore(STORE).index('profile').getAll(profile));return rows.sort((a,b)=>b.createdAt-a.createdAt||b.id.localeCompare(a.id))}
async function get(id){const profile=active;checkProfile(profile);if(!validId(id))throw Error('Toma no válida');const db=await open(),row=await request(db.transaction(STORE,'readonly').objectStore(STORE).get([profile,id]));if(!row)throw Error('Toma no encontrada');return row}
async function updateNote(t,value){
 const profile=active;checkProfile(profile)
 if(!validId(t.id)||t.profile!==profile)throw Error('Perfil no disponible')
 const db=await open(),tx=db.transaction(STORE,'readwrite'),done=completed(tx)
 const store=tx.objectStore(STORE),item=store.get([profile,t.id]),note=safeText(value,160)
 item.onsuccess=()=>{
  if(!item.result||item.result.note!==t.note){tx.abort();return}
  store.put({...item.result,note})
 }
 await done;t.note=note
}
function annotate(t,text){return remember(updateNote(t,text))}
async function remove(id){const profile=active;checkProfile(profile);if(!validId(id))throw Error('Toma no válida');const db=await open(),tx=db.transaction(STORE,'readwrite'),done=completed(tx);tx.objectStore(STORE).delete([profile,id]);await done}
function toBase64(bytes){let s='';for(let i=0;i<bytes.length;i+=16384)s+=String.fromCharCode(...bytes.subarray(i,i+16384));return btoa(s)}
function fromBase64(s){if(typeof s!=='string'||s.length>8_000_004||!/^[A-Za-z0-9+/]*={0,2}$/.test(s)||s.length%4)throw Error('Audio codificado no válido');const size=s.length/4*3-(s.endsWith('==')?2:s.endsWith('=')?1:0)
 if(size>MAX_SIZE)throw Error('Audio demasiado grande.')
 const bytes=new Uint8Array(size)
 for(let i=0,pos=0;i<s.length;i+=65536){
  const raw=atob(s.slice(i,i+65536))
  for(let j=0;j<raw.length;j++)bytes[pos++]=raw.charCodeAt(j)
 }
 return bytes}
async function hash(value){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))),x=>x.toString(16).padStart(2,'0')).join('')}
async function pack(t){checkTake(t);const payload={...(t.note?{note:t.note}:{}),id:t.id,createdAt:t.createdAt,durationMs:t.durationMs,context:t.context,group:t.group,interrupted:!!t.interrupted,type:t.blob.type,audio:toBase64(new Uint8Array(await t.blob.arrayBuffer()))};return {schema:4,kind:'fala-personal-voice',payload,sha256:await hash(JSON.stringify(payload))}}
async function unpack(raw){if(typeof raw!=='string'||raw.length>9_000_000)throw Error('Archivo demasiado grande');const v=JSON.parse(raw);if(v.schema!==4||v.kind!=='fala-personal-voice'||!v.payload||await hash(JSON.stringify(v.payload))!==v.sha256)throw Error('Formato o integridad de copia no válidos');const p=v.payload;
 return checkTake({...(p.note!==undefined?{note:p.note}:{}),id:p.id,createdAt:p.createdAt,durationMs:p.durationMs,context:p.context,group:p.group,interrupted:!!p.interrupted,blob:new Blob([fromBase64(p.audio)],{type:p.type})})}
async function restore(raw){const t=await unpack(raw);return remember(writeTake(active,t))}
async function importForRecovery(profile,takes){
 if(!validProfile(profile)||profile===active||!Array.isArray(takes)||takes.length>MAX_COUNT||new Set(takes.map(t=>t.id)).size!==takes.length||takes.reduce((n,t)=>n+checkTake(t).blob.size,0)>MAX_BYTES)throw Error('Historial de recuperación no válido.');
 const db=await open(),tx=db.transaction(STORE,'readwrite'),done=completed(tx),store=tx.objectStore(STORE),scan=store.index('profile').getAll(profile);
 let failure=null;scan.onsuccess=()=>{if(scan.result.length){failure=Error('El perfil de destino ya tiene tomas.');tx.abort();return}for(const t of takes)store.add({...t,profile})};
 try{await done}catch(e){throw failure||e}
}
async function discardRecovery(profile){if(!validProfile(profile)||profile===active)throw Error('Perfil no válido');const db=await open(),tx=db.transaction(STORE,'readwrite'),done=completed(tx),store=tx.objectStore(STORE),scan=store.index('profile').getAll(profile);scan.onsuccess=()=>{for(const t of scan.result)store.delete([profile,t.id])};await done}
function clearPlayers(){renderToken++;for(const u of urls)URL.revokeObjectURL(u);urls=[]}
function download(blob,filename){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500)}
async function exportBackup(t){if(exporting)throw Error('Hay una exportación en curso.');exporting=true;try{const value=JSON.stringify(await pack(t)),name='FALA-'+new Date().toISOString().slice(0,10)+'.json';if(window.FALA_NATIVE)return await window.FALA_NATIVE.save(name,value);download(new Blob([value],{type:'application/json'}),name);return {}}finally{exporting=false}}
async function exportAudio(t){checkTake(t);if(exporting)throw Error('Hay una exportación en curso.');exporting=true;try{const name='FALA-voz-'+t.id+'.'+mimeType(t.blob.type);if(window.FALA_NATIVE)return await window.FALA_NATIVE.saveAudio(name,toBase64(new Uint8Array(await t.blob.arrayBuffer())),t.blob.type.split(';')[0]);download(t.blob,name);return {}}finally{exporting=false}}
const outcome=r=>r?.saved===true?'Archivo guardado.':r?.saved===false?'Guardado cancelado.':'Comprueba el archivo en el destino elegido.';
function node(tag,text,parent){const el=document.createElement(tag);if(text!=null)el.textContent=text;if(parent)parent.append(el);return el}
function button(text,parent,action,status){const b=node('button',text,parent);b.type='button';b.onclick=async()=>{b.disabled=true;try{await action()}catch(e){status.textContent=e.message||'Acción no completada.'}finally{b.disabled=false}};return b}
function label(t){return new Date(t.createdAt).toLocaleString('es-PE')+' · '+Math.round(t.durationMs/1000)+' s'+(t.interrupted?' · interrumpida':'')}
function player(t,parent){node('p',t.context+' · '+label(t),parent);const a=node('audio',null,parent);a.controls=true;a.preload='none';const u=URL.createObjectURL(t.blob);urls.push(u);a.src=u;a.onplay=()=>parent.closest('article')?.querySelectorAll('audio').forEach(other=>{if(other!==a)other.pause()});return a}
async function courseTakes(course){
 const rows=await list()
 return rows.filter(t=>course?t.group==='course:'+course:!/^course:[a-z][a-z0-9-]{1,63}$/.test(t.group))
}
async function render(parent,course){
 clearPlayers();const stamp=renderToken,box=node('article',null,parent),status=node('p','Cargando historial…',box);status.setAttribute('role','status');
 try{const rows=await courseTakes(course);if(stamp!==renderToken||!box.isConnected)return;
 status.textContent=rows.length+' tomas · '+(rows.reduce((n,t)=>n+t.blob.size,0)/1e6).toFixed(1)+' MB. Límite: 100 tomas o 64 MB por perfil.';
 node('p','Grabaciones locales, sin evaluación automática de pronunciación. Los respaldos de progreso no incluyen los audios. Respalda las tomas que quieras conservar fuera de este dispositivo.',box);
 const importLabel=node('label','Recuperar una toma respaldada ',box),input=node('input',null,importLabel);input.type='file';input.accept='.json,application/json';input.onchange=async()=>{try{const f=input.files[0];if(!f)return;if(f.size>9_000_000)throw Error('Archivo demasiado grande');if(!confirm('¿Añadir esta grabación al perfil actual?'))return;await restore(await f.text());if(stamp===renderToken){box.remove();await render(parent,course)}}catch(e){status.textContent=e.message}finally{input.value=''}};
 if(!rows.length){node('p','Todavía no hay grabaciones. Usa Grabar en cualquier ejercicio oral.',box);return}
 const filter=node('select',null,box);filter.setAttribute('aria-label','Filtrar por actividad');const all=node('option','Todas las actividades',filter);all.value='';for(const group of new Set(rows.map(t=>t.group))){const op=node('option',rows.find(t=>t.group===group).context,filter);op.value=group}
 const area=node('div',null,box);
 const draw=()=>{for(const u of urls)URL.revokeObjectURL(u);urls=[];area.replaceChildren();const filtered=rows.filter(t=>!filter.value||t.group===filter.value);
 const comparison=node('details',null,area);node('summary','Comparar dos tomas',comparison);node('p','Selecciona dos grabaciones de una misma actividad si quieres valorar cambios. Escucha de forma alternada; no se asigna una nota automática.',comparison);
 const picks=[node('select',null,comparison),node('select',null,comparison)];picks.forEach((sel,i)=>{sel.setAttribute('aria-label','Toma '+(i+1));for(const t of filtered){const op=node('option',t.context+' · '+label(t),sel);op.value=t.id}sel.selectedIndex=Math.min(i,filtered.length-1)});
 const compare=node('div',null,comparison);button('Escuchar ambas',comparison,async()=>{compare.querySelectorAll('audio').forEach(a=>{a.pause();URL.revokeObjectURL(a.src)});compare.replaceChildren();if(picks[0].value===picks[1].value)throw Error('Selecciona dos tomas distintas.');for(const sel of picks)player(filtered.find(t=>t.id===sel.value),compare)},status);
 filtered.forEach(t=>{const row=node('details',null,area);node('summary',t.context+' · '+label(t),row);const controls=node('div',null,row);const field=node('label','Nota local · incluida en el respaldo de voz',row)
 const note=node('input',null,field);note.maxLength=160;note.value=t.note||''
 button('Guardar nota',field,async()=>{await annotate(t,note.value);status.textContent='Nota guardada en el dispositivo.'},status)
 button('Reproducir toma',controls,async()=>{if(!row.querySelector('audio'))player(t,row);await row.querySelector('audio').play()},status);button('Guardar audio',controls,async()=>{status.textContent=outcome(await exportAudio(t))},status);button('Respaldar toma',controls,async()=>{status.textContent=outcome(await exportBackup(t))},status);button('Eliminar',controls,async()=>{if(!confirm('¿Eliminar únicamente esta grabación local?'))return;await remove(t.id);if(stamp===renderToken){box.remove();await render(parent,course)}},status)})};
 filter.onchange=draw;draw();
 }catch(e){status.textContent='No se pudo abrir el historial. '+(e.message||'')}
}
window.FALA_VOICE={courseTakes,setProfile,save,createTake,flush,list,listForCheckpoint,importForRecovery,discardRecovery,get,annotate,remove,pack,unpack,restore,exportBackup,exportAudio,clearPlayers,render};
})();

// Rules-only insights: first-attempt evidence, not a language proficiency diagnosis.
(()=>{'use strict';
const MIN=60000,DAY=86400000;
const dateKey=t=>{const d=new Date(t);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const sum=(rows,fn)=>rows.reduce((s,r)=>s+fn(r),0);
const median=values=>{const v=[...values].sort((a,b)=>a-b);return v.length?(v[Math.floor((v.length-1)/2)]+v[Math.floor(v.length/2)])/2:null};
function first(r){const a=Object.values(r.answers||{}).filter(v=>typeof v.firstOk==='boolean');return {n:a.length,hits:a.filter(v=>v.firstOk).length}}
function latest(rows){const m=new Map();for(const r of rows.filter(r=>r.done).sort((a,b)=>a.updated-b.updated))m.set(r.i+':'+r.b,r);return [...m.values()]}
function dates(n,now){return Array.from({length:n},(_,i)=>{const d=new Date(now);d.setDate(d.getDate()-n+i+1);return dateKey(d)})}
function period(rows,durations,n,now,goal){
 const keys=dates(n,now),keyset=new Set(keys),msByDate=new Map()
 for(const r of rows){
  const daily=r.days&&Object.keys(r.days).length?r.days:{[dateKey(r.updated)]:r.ms}
  for(const [date,ms] of Object.entries(daily))if(keyset.has(date))msByDate.set(date,(msByDate.get(date)||0)+ms)
 }
 const days=keys.map(date=>({date,ms:msByDate.get(date)||0}))
 const recent=latest(rows.filter(r=>r.updated<=now&&keyset.has(dateKey(r.updated))));
 const groups=new Map();for(const r of recent){if(!groups.has(r.i))groups.set(r.i,[]);groups.get(r.i).push(r)}
 const full=[...groups.entries()].filter(([,rs])=>rs.length===6).map(([i,rs])=>({i,ms:sum(rs,r=>r.ms)}));
 const target=sum(durations,x=>x)*MIN;
 const blocks=durations.map((d,b)=>{const rs=recent.filter(r=>r.b===b),a=rs.map(first),n=sum(a,x=>x.n),hits=sum(a,x=>x.hits);return {b,count:rs.length,medianMs:median(rs.map(r=>r.ms)),targetMs:d*MIN,n,hits,accuracy:n>=5?hits/n:null}});
 const hits=sum(blocks,b=>b.hits),evidence=sum(blocks,b=>b.n);
 return {days,activeMs:sum(days,d=>d.ms),activeDays:days.filter(d=>d.ms>0).length,plannedDays:Math.round(n*goal/7),plannedMs:Math.round(n*goal/7)*target,uniqueBlocks:recent.length,full,partial:groups.size-full.length,medianMs:median(full.map(x=>x.ms)),nearTarget:full.filter(x=>x.ms>=.8*target&&x.ms<=1.2*target).length,short:full.filter(x=>x.ms<.8*target).length,long:full.filter(x=>x.ms>1.2*target).length,blocks,hits,evidence,accuracy:evidence>=10?hits/evidence:null};
}
function history(rows,r,now=Date.now()){
 const same=latest(rows.filter(x=>x.id!==r.id&&x.b===r.b&&x.updated>=now-28*DAY&&x.updated<=now&&x.mode==='training')).map(first);
 const n=sum(same,a=>a.n),hits=sum(same,a=>a.hits);return {n,hits,accuracy:n>=8?hits/n:null};
}
function adapt(rows,r,base,goalMs,now=Date.now()){
 if(r.mode!=='training'||base==='reinforce')return base;
 const current=first(r);
 if(current.n>=3&&current.hits/current.n<.7)return 'reinforce'
 if(current.n>=3&&current.hits/current.n<.85)return base
 const h=history(rows,r,now);
 if(h.accuracy!==null&&h.accuracy<.7)return 'reinforce';
 if(h.accuracy!==null&&h.accuracy>=.85&&base==='practice'&&r.hintUsed!==true)return 'challenge';
 return base;
}
const activities=[
 ['Escucha','Escucha dos veces una expresión del curso; distingue datos y confirma lo comprendido.','oralHome()'],
 ['Dictado','Recupera dictados fallados; compara palabra por palabra sin mirar primero el modelo.','studyReviewView()'],
 ['Frases','Practica traducción activa, luego corrige verbos y conectores.','languageHome()'],
 ['Conversación','Haz dos tomas de una misma consigna y compara claridad, pausas y datos comunicados.','oralHome()'],
 ['Escritura','Redacta una respuesta breve, revisa concordancia y reescribe sin copiar.','languageHome()'],
 ['Cierre','Recupera preguntas falladas y explica en voz alta por qué elegiste una respuesta.','recallHome()']
];
const medical=[
 ['Localización','Pergunte onde a pessoa sente a dor sem sugerir uma causa.','Onde o senhor sente a dor? Pode mostrar o local?'],
 ['Cronología','Confirme quando começou e se mudou desde então.','Quando começou? Desde então, melhorou, piorou ou ficou igual?'],
 ['Alergias','Pergunte se há alergias conhecidas e repita o que ouviu.','O senhor tem alguma alergia conhecida? Entendi que tem alergia a… Está correto?'],
 ['Medicaciones','Pergunte quais medicamentos a pessoa usa, sem indicar mudanças.','Quais medicamentos o senhor usa atualmente? Com que frequência?'],
 ['Comprensión','Peça que a pessoa explique com suas palavras o que entendeu.','Para confirmar se expliquei bem, poderia me dizer com suas palavras o que entendeu?'],
 ['Handoff','Comunique à equipe um relato fictício e deixe clara uma informação que falta.','A pessoa relata… Ainda precisamos confirmar quando os sintomas começaram.'],
 ['Privacidad','Peça permissão para fazer uma pergunta pessoal e explique que pode não responder.','Posso fazer uma pergunta pessoal? Se preferir, não precisa responder agora.'],
 ['Cierre','Resuma apenas o que foi relatado e pergunte se falta algum detalhe.','Pelo que entendi, o senhor relatou… Está correto? Há mais algum detalhe que gostaria de acrescentar?']
];
function model(rows,durations,now=Date.now(),goal=5){
 const safe=rows.filter(r=>r&&Number.isInteger(r.b)&&r.b>=0&&r.b<durations.length&&Number.isInteger(r.i)&&r.i>=0&&r.i<156&&Number.isFinite(r.updated)&&r.updated<=now);
 const week=period(safe,durations,7,now,goal),month=period(safe,durations,30,now,goal),weak=month.blocks.filter(b=>b.accuracy!==null&&b.accuracy<.8).sort((a,b)=>a.accuracy-b.accuracy)[0]||null;
 const focus=weak?activities[weak.b]:null;
 const plan=focus?[{minutes:10,label:'Recuperación de errores',action:'studyReviewView()'},{minutes:25,label:focus[1],action:focus[2]},{minutes:10,label:'Transferencia sin mirar el modelo',action:'recallHome()'}]:[{minutes:45,label:'Continuar la siguiente sesión completa',action:'go(1)'}];
 return {week,month,weak,plan,medical}
}
window.FALA_INSIGHTS={model,adapt,history,medical};
})();

// Canonical ZIP STORE. Verify every header including offsets, flags and central directory.
(()=>{
const encoder=new TextEncoder(),limit=170_000_000
const table=Uint32Array.from({length:256},(_,v)=>{
 for(let i=0;i<8;i++)v=(v>>>1)^((v&1)?0xedb88320:0)
 return v
})
function crc(bytes){
 let v=-1
 for(const b of bytes)v=(v>>>8)^table[(v^b)&255]
 return (v^-1)>>>0
}
async function entry(name,blob){
 const bytes=new Uint8Array(await blob.arrayBuffer())
 const sha256=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('')
 return {name,size:blob.size,sha256,crc:crc(bytes)}
}
function header(e,offset,central=false){
 const name=encoder.encode(e.name),n=central?46:30,b=new Uint8Array(n+name.length),d=new DataView(b.buffer)
 d.setUint32(0,central?0x02014b50:0x04034b50,true)
 if(central){d.setUint16(4,20,true);d.setUint32(42,offset,true)}
 const k=central?2:0
 d.setUint16(k+4,20,true);d.setUint16(k+12,33,true)
 d.setUint32(k+14,e.crc,true)
 for(const i of [18,22])d.setUint32(k+i,e.size,true)
 d.setUint16(k+26,name.length,true);b.set(name,n)
 return b
}
function directory(entries){
 let pos=0,size=0
 const parts=entries.map(e=>{
  const h=header(e,pos,true)
  pos+=h.length-16+e.size;size+=h.length
  return h
 })
 const end=new Uint8Array(22),d=new DataView(end.buffer)
 d.setUint32(0,0x06054b50,true)
 for(const i of [8,10])d.setUint16(i,entries.length,true)
 d.setUint32(12,size,true);d.setUint32(16,pos,true)
 return new Blob([...parts,end])
}
const filename=i=>'parte-'+i+'.json'
async function pack(count,read){
 if(!Number.isInteger(count)||count<1||count>103)throw Error("Cantidad de partes no válida.")
 const files=[],entries=[]
 for(let i=0;i<count;i++){
  const data=new Blob([await read(i)])
  if(!data.size||data.size>38000000)throw Error('Tamaño de parte no válido.')
  const e=await entry(filename(i),data)
  files.push(header(e,0),data);entries.push(e)
 }
 const manifest=new Blob([JSON.stringify({format:'FALA',version:1,partsSchema:5,entries})])
 const first=await entry('manifest.json',manifest)
 return new Blob([header(first,0),manifest,...files,directory([first,...entries])],{type:'application/zip'})
}
async function unpack(file){
 function check(ok){if(!ok)throw Error('ZIP FALA incompleto, incompatible o dañado.')}
 check(file.size>=80&&file.size<=limit)
 let offset=0
 async function match(expected){
  const actual=new Uint8Array(await file.slice(offset,offset+expected.length).arrayBuffer())
  check(actual.length===expected.length&&actual.every((v,i)=>v===expected[i]))
  offset+=actual.length
 }
 async function read(name,size){
  const start=offset+30+name.length,data=file.slice(start,start+size)
  check(data.size===size)
  const e=await entry(name,data)
  await match(header(e,offset));offset+=size
  return [data,e]
 }
 const n=new DataView(await file.slice(0,30).arrayBuffer()).getUint32(18,true)
 check(n>0&&n<=32000)
 const [manifest,first]=await read('manifest.json',n)
 const raw=await manifest.text(),m=JSON.parse(raw)
 check(JSON.stringify(m)===raw)
 check(m.format==='FALA'&&m.version===1&&m.partsSchema===5&&Array.isArray(m.entries)&&m.entries.length>0&&m.entries.length<=103)
 const result=[],entries=[first]
 for(const [i,item] of m.entries.entries()){
  check(item.name===filename(i)&&Number.isInteger(item.size)&&item.size>0&&item.size<=38000000)
  const [data,e]=await read(item.name,item.size)
  check(item.sha256===e.sha256&&item.crc===e.crc)
  entries.push(e);result.push(data)
 }
 await match(new Uint8Array(await directory(entries).arrayBuffer()))
 check(offset===file.size)
 return result
}
window.FALA_ARCHIVE={pack,unpack}
})()
;// Independently verifiable, multipart recovery set for a single study profile.
(()=>{'use strict';
const LIMIT=9_500_000,MAX_PARTS=103,MAX_FILES=100,MAX_AUDIO=64_000_000;
let session=null,working=false;
const hex=s=>typeof s==='string'&&/^[a-f0-9]{32}$/.test(s);
const uuid=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
const hash=async value=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))),n=>n.toString(16).padStart(2,'0')).join('');
async function seal(payload){const raw=JSON.stringify({schema:5,kind:'fala-personal-recovery',payload,sha256:await hash(JSON.stringify(payload))});if(raw.length>LIMIT)throw Error('Parte demasiado grande.');return raw}
async function unseal(raw){if(typeof raw!=='string'||raw.length>LIMIT)throw Error('Parte demasiado grande.');const x=JSON.parse(raw),p=x.payload;if(x.schema!==5||x.kind!=='fala-personal-recovery'||!p||!hex(p.set)||!Number.isInteger(p.part)||!Number.isInteger(p.total)||p.total<1||p.total>MAX_PARTS||p.part<1||p.part>p.total||!['profile','checkpoint','voice'].includes(p.type)||await hash(JSON.stringify(p))!==x.sha256)throw Error('Parte dañada o no compatible.');return p}
function prepareParts(source,takes){
 if(!Array.isArray(takes)||takes.length>MAX_FILES||takes.reduce((n,t)=>n+t.blob.size,0)>MAX_AUDIO||new Set(takes.map(t=>t.id)).size!==takes.length)throw Error('Historial no válido.');
 const parts=[{type:'profile',data:{...(source.notebook?{notebook:source.notebook,format:2}:{}),name:source.name,record:source.record,voiceIds:takes.map(t=>t.id),hasCheckpoint:!!source.checkpoint}}];
 if(source.checkpoint)parts.push({type:'checkpoint',data:source.checkpoint});
 let group=[],size=0;
 for(const t of takes){const estimate=Math.ceil(t.blob.size/3)*4+2500;if(size+estimate>8_800_000&&group.length){parts.push({type:'voice',takes:group});group=[];size=0}group.push(t);size+=estimate}
 if(group.length)parts.push({type:'voice',takes:group});
 return {set:uuid(),parts,confirmed:new Set()}
}
async function encodePart(s,index){const p=s.parts[index];if(!p)throw Error('Parte no válida.');const data=p.type==='voice'?await Promise.all(p.takes.map(t=>window.FALA_VOICE.pack(t))):p.data;return seal({set:s.set,part:index+1,total:s.parts.length,type:p.type,data})}
async function decodeSet(files){
 if(!Array.isArray(files)||!files.length||files.length>MAX_PARTS)throw Error('Selecciona todas las partes del respaldo.');
 let setId=null,total=null,parts=new Map(),voices=[],voiceIds=new Set(),audioBytes=0,profile=null,checkpoint=null;
 for(const f of files){if(f.size!=null&&f.size>LIMIT*4)throw Error('Parte demasiado grande.');const p=await unseal(typeof f==='string'?f:await f.text());
  if(setId===null){setId=p.set;total=p.total}if(setId!==p.set||total!==p.total||parts.has(p.part))throw Error('Hay partes duplicadas o de respaldos diferentes.');parts.set(p.part,p.type);
  if(p.type==='profile'){if(profile||p.part!==1||!p.data||!Array.isArray(p.data.voiceIds)||p.data.voiceIds.length>MAX_FILES||p.data.voiceIds.some(id=>!hex(id))||new Set(p.data.voiceIds).size!==p.data.voiceIds.length||typeof p.data.hasCheckpoint!=='boolean')throw Error('Índice del perfil no válido.');profile=p.data}
  if(p.type==='checkpoint'){if(checkpoint||!p.data)throw Error('Punto de recuperación no válido.');checkpoint=p.data}
  if(p.type==='voice'){if(!Array.isArray(p.data)||!p.data.length||p.data.length>MAX_FILES)throw Error('Parte de audio no válida.');for(const packed of p.data){const t=await window.FALA_VOICE.unpack(JSON.stringify(packed));if(voiceIds.has(t.id)||voices.length>=MAX_FILES||(audioBytes+=t.blob.size)>MAX_AUDIO)throw Error('Historial duplicado o demasiado grande.');voiceIds.add(t.id);voices.push(t)}}
 }
 if(parts.size!==total||!profile||profile.hasCheckpoint!==!!checkpoint||profile.voiceIds.length!==voices.length||profile.voiceIds.some(id=>!voiceIds.has(id)))throw Error('Faltan partes del respaldo o grabaciones. No se modificó ningún perfil.');
 return {setId,notebook:profile.notebook||null,name:profile.name,record:profile.record,checkpoint,voices}
}
function selectVoices(voices){
 if(!voices.length)return Promise.resolve([])
 return new Promise(resolve=>{
  const dialog=node('dialog',null,document.body)
  dialog.setAttribute('aria-label','Grabaciones del respaldo')
  node('h2','Grabaciones del respaldo',dialog)
  const all=node('button','Marcar todas',dialog),none=node('button','Desmarcar todas',dialog)
  const list=node('div',null,dialog)
  list.style.cssText='max-height:45vh;overflow:auto;overflow-wrap:anywhere'
  const checks=voices.map((v,i)=>{
   const label=node('label',null,list)
   label.style.display='block'
   const check=node('input',null,label)
   check.type='checkbox';check.checked=true
   node('span',' '+(i+1)+' · '+v.context+' · '+new Date(v.createdAt).toLocaleString()+' · '+Math.ceil(v.durationMs/1000)+' s',label)
   return check
  })
  all.onclick=()=>checks.forEach(c=>c.checked=true)
  none.onclick=()=>checks.forEach(c=>c.checked=false)
  const finish=value=>{dialog.close();dialog.remove();resolve(value)}
  node('button','Continuar',dialog).onclick=()=>finish(voices.filter((_,i)=>checks[i].checked))
  node('button','Cancelar',dialog).onclick=()=>finish(null)
  dialog.oncancel=e=>{e.preventDefault();finish(null)}
  dialog.showModal()
 })
}
function node(tag,text,parent){const el=document.createElement(tag);if(text!=null)el.textContent=text;if(parent)parent.append(el);return el}
function download(raw,name){const u=URL.createObjectURL(raw instanceof Blob?raw:new Blob([raw],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500);return {}}
async function prepare(){const source=await window.FALA_PERSONAL.captureRecovery();const takes=await window.FALA_VOICE.list();session=prepareParts(source,takes);return session}
async function savePart(index){if(!session)throw Error('Primero prepara el respaldo.');const raw=await encodePart(session,index),name='FALA-respaldo-'+session.set+'-'+String(index+1).padStart(3,'0')+'.json';const result=window.FALA_NATIVE?await window.FALA_NATIVE.save(name,raw):download(raw,name);if(result.saved===true)session.confirmed.add(index);return result}
async function decodeZip(file){
 const parts=await window.FALA_ARCHIVE.unpack(file)
 const first=await unseal(await parts[0].text())
 if(first.type!=='profile'||!first.data.localCourses)return decodeSet(parts)
 const copy=await decodeSet(parts.slice(0,first.total))
 copy.courses=await window.FALA_ROOM.verifySnapshot(first.data.localCourses,parts.slice(first.total))
 return copy
}
function mount(box){
 box.className='recoveryPanel';
 const status=node('p','El respaldo incluye el perfil activo, su punto de recuperación si existe y todas sus grabaciones. Para otros perfiles, cambia de usuario y repite. No se cifra.',box);status.setAttribute('role','status');
 const save=node('button','Guardar respaldo completo',box)
 save.id='saveCompleteZip';save.className='cta'
 const restore=node('button','Restaurar respaldo',box),zip=node('input',null,box)
 zip.type='file';zip.accept='.zip';zip.hidden=true
 restore.onclick=()=>zip.click()
 save.onclick=async()=>{
  if(working)return
  working=true
  try{
   const picker=!window.FALA_NATIVE&&window.showSaveFilePicker?.({suggestedName:'FALA_'+(window.FALA_SYNC.name()||'perfil').replace(/[^a-z0-9_-]/gi,'_')+'_'+new Date().toISOString().slice(0,10)+'.zip'})
   const handle=await picker
   status.textContent='Preparando y verificando…'
   const source=await window.FALA_PERSONAL.captureRecovery()
   const set=prepareParts(source,await window.FALA_VOICE.list())
   const courses=await window.FALA_ROOM?.snapshot()
   const extra=courses?.files||[]
   if(extra.length||courses?.meta.ptPlan||courses&&courses.meta.minutes!==30){
    await window.FALA_ROOM.verifySnapshot(courses.meta,extra)
    set.parts[0].data.localCourses=courses.meta
   }
   const file=await window.FALA_ARCHIVE.pack(set.parts.length+extra.length,i=>
    i<set.parts.length?encodePart(set,i):extra[i-set.parts.length])
   await window.FALA_ARCHIVE.unpack(file)
   if(window.FALA_NATIVE?.saveZip){
    const name='FALA_'+source.name.replace(/[^a-z0-9_-]/gi,'_')+'_'+new Date().toISOString().slice(0,10)+'.zip'
    status.textContent=(await window.FALA_NATIVE.saveZip(name,file)).saved?'Respaldo guardado.':'Guardado cancelado.'
   }else if(handle){
    const stream=await handle.createWritable()
    await stream.write(file);await stream.close()
    status.textContent='Respaldo guardado.'
   }else{
    download(file,'FALA_'+source.name.replace(/[^a-z0-9_-]/gi,'_')+'_'+new Date().toISOString().slice(0,10)+'.zip')
    status.textContent='Descarga solicitada. Comprueba el ZIP en Descargas.'
   }
  }catch(e){status.textContent=e.message}finally{working=false}
 }
 const legacy=node('details',null,box)
 node('summary','Compatibilidad con archivos anteriores',legacy)
 box=legacy
 const prepareButton=node('button','Preparar respaldo integral',box),partArea=node('div',null,box);
 prepareButton.className='cta';partArea.className='recoveryParts';
 const importLabel=node('label','Recuperar un respaldo integral (selecciona todas sus partes) ',box),input=node('input',null,importLabel);input.type='file';input.multiple=true;input.accept='.json,application/json';
 function renderParts(){partArea.replaceChildren();if(!session)return;node('p','Respaldo formado por '+session.parts.length+' archivo(s). Conserva todos juntos. Si falta uno, no se restaurará.',partArea);
 session.parts.forEach((p,i)=>{const label=p.type==='profile'?'progreso':p.type==='checkpoint'?'punto de recuperación':'grabaciones ('+p.takes.length+')';const b=node('button','Guardar '+(i+1)+'/'+session.parts.length+' · '+label+(session.confirmed.has(i)?' ✓':''),partArea);b.onclick=async()=>{if(working)return;working=true;b.disabled=true;try{const r=await savePart(i);status.textContent=r.saved===true?'Parte guardada. '+session.confirmed.size+'/'+session.parts.length+' confirmadas por Android.':r.saved===false?'Guardado cancelado; vuelve a guardar esta parte.':'Descarga/compartición solicitada. Comprueba el archivo fuera de FALA.';renderParts()}catch(e){status.textContent=e.message}finally{working=false;b.disabled=false}}})}
 prepareButton.onclick=async()=>{if(working)return;working=true;prepareButton.disabled=true;try{await prepare();status.textContent='Copia preparada. Guarda todas las partes; puedes repetir el guardado.';renderParts()}catch(e){status.textContent=e.message}finally{working=false;prepareButton.disabled=false}};
 zip.onchange=input.onchange=async event=>{const input=event.target;if(working)return;working=true;input.disabled=true;try{const copy=input===zip?await decodeZip(input.files[0]):await decodeSet([...input.files]);const existing=window.FALA_PERSONAL.recoveredProfile(copy.setId)
 if(existing){
  if(confirm('Este respaldo ya se importó. ¿Abrir '+existing.name+'?')){
   await window.FALA_PERSONAL.switchProfile(existing.id)
   status.textContent='El perfil ya está disponible.'
   return
  }
  if(!confirm('¿Crear intencionalmente otra copia sin modificar la anterior?'))return
 }else if(!confirm('¿Añadir '+copy.name+' como perfil recuperado, con '+copy.voices.length+' grabaciones, '+(copy.courses?.files.length||0)+' cursos importados y '+Object.keys(copy.notebook?.data||{}).length+' entradas privadas? No se sustituirá ningún perfil.'))return;
 if(copy.courses){
  const selected=await window.FALA_ROOM.selectRestore(copy.courses)
  if(!selected)return
  copy.courses=await window.FALA_ROOM.subset(copy.courses,selected.ids,selected.exclude)
 }
 const selectedVoices=await selectVoices(copy.voices)
 if(!selectedVoices)return
 copy.voices=selectedVoices
 if(copy.notebook&&!confirm('¿Incluir el cuaderno de portugués? Cancelar lo excluye.'))copy.notebook=null
 if(!confirm('Crear perfil nuevo con '+copy.voices.length+' grabaciones, '+(copy.notebook?'con':'sin')+' cuaderno de portugués y '+(copy.courses?.files.length||0)+' cursos adicionales. ¿Continuar?'))return
 const ok=await window.FALA_PERSONAL.restoreRecovery(copy);status.textContent=ok?'Perfil recuperado.':'No se completó la recuperación. El original se conserva.'}catch(e){status.textContent=e.message||'Copia no válida.'}finally{working=false;input.disabled=false;input.value=''}};
 renderParts()
}
window.FALA_RECOVERY={selectVoices,decodeZip,mount,prepareParts,encodePart,decodeSet,seal,unseal};
})();

(()=>{
'use strict';
const certificate='488960023bf2e9d567fc6070872aab7044da7c0ae04c2c57c0ffdd32e70fbaab';
const fields='applicationId certificate channel minSdk notes publishedAt schema sha256 size url version versionCode';
function validate(m,channel,installed){
 const number=(v,max)=>Number.isInteger(v)&&v>0&&v<=max;
 const invalid=()=>{throw Error('Manifiesto no válido o incompatible con este dispositivo.')};
 if(!m||Object.keys(m).sort().join(' ')!==fields||m.schema!==1||
    m.applicationId!=='org.fala.independence'||m.certificate!==certificate||
    !['stable','experimental'].includes(channel)||m.channel!==channel||
    typeof m.version!=='string'||!/^(0|[1-9]\d{0,5})(\.(0|[1-9]\d{0,5})){2}$/.test(m.version)||
    !number(m.versionCode,2100000000)||!number(m.minSdk,installed.sdk)||!number(m.size,536870912)||
    typeof m.sha256!=='string'||!/^[a-f0-9]{64}$/.test(m.sha256)||
    typeof m.notes!=='string'||!m.notes.trim()||m.notes.length>2000||/[\u0000-\u0009\u000b-\u001f]/.test(m.notes)||
    typeof m.publishedAt!=='string'||!Number.isFinite(Date.parse(m.publishedAt))||
    new Date(m.publishedAt).toISOString()!==m.publishedAt||
    m.url!=='https://github.com/sandocar13-ai/fala-updates/releases/download/'+channel+'-'+m.version+'/FALA-'+m.version+'-release.apk')invalid();
 if(m.versionCode<installed.versionCode)throw Error('Se rechazó una versión anterior.');
 return m.versionCode===installed.versionCode?null:m;
}
function parse(raw){
 // Schema 1 is flat. Count JSON keys before JSON.parse can collapse duplicates.
 try{
  const value=JSON.parse(raw);
  const count=raw.match(/"(?:[^"\\]|\\.)*"\s*:/g)?.length;
  if(count===Object.keys(value).length)return value;
 }catch{}
 throw Error('Manifiesto ilegible o con campos duplicados.');
}
if(typeof window==='undefined'){module.exports={validate,certificate,parse};return}
const api=window.FALA_UPDATE;
if(!api)return;
const hour=3600000,key='fala-ota-1';
let prefs={},info,offer,ready=false,phase='',status='',percent=0,lastAttempt=0;
try{prefs=JSON.parse(localStorage.getItem(key))||{}}catch{}
let channel=prefs.channel==='experimental'?'experimental':'stable';
const history=Array.isArray(prefs.history)?prefs.history.slice(0,12):[];
const date=t=>t?new Date(t).toLocaleString('es-PE'):'Nunca';
function log(message){
 status=message;
 history.unshift(date(Date.now())+' · '+channel+' · '+message);
 history.splice(12);
 try{localStorage.setItem(key,JSON.stringify({...prefs,channel,history}))}catch{}
}
function render(){
 const link=document.getElementById('falaUpdateLink');
 if(link)link.textContent=offer?'Actualización disponible · '+offer.version:'Ajustes · Actualizaciones';
 const box=document.getElementById('falaOTA');
 if(!box)return;
 box.replaceChildren();
 function add(tag,text,action){
  const el=document.createElement(tag);el.textContent=text;box.append(el);
  if(action){el.disabled=!!phase;el.onclick=action}
  return el;
 }
 add('h2','Actualizaciones');
 if(!info){add('p',status||'Consultando la instalación…');return}
 add('p','Instalada '+info.version+' ('+info.versionCode+') · Última comprobación '+date(prefs[channel]));
 const select=add('select','');select.setAttribute('aria-label','Canal de actualización');
 select.add(new Option('Estable','stable'));select.add(new Option('Experimental','experimental'));
 select.value=channel;select.disabled=!!phase;
 select.onchange=()=>{channel=select.value;offer=null;ready=false;log('Canal seleccionado');check(true)};
 add('button','Comprobar actualizaciones',()=>check(true));
 if(info.certificate!==certificate)add('p','Firma distinta de la oficial. Exporta cada perfil antes de migrar.');
 if(offer){
  add('h3','Disponible '+offer.version+' · '+(offer.size/1048576).toFixed(1)+' MiB');
  add('p',date(offer.publishedAt)+' · '+offer.notes).style.whiteSpace='pre-wrap';
  if(info.certificate===certificate)add('button',ready?'Instalar':'Descargar',transfer);
  add('button','Posponer 24 h',()=>{prefs[channel+'Until']=Date.now()+24*hour;offer=null;ready=false;log('Actualización pospuesta');render()});
 }
 if(phase==='download'){
  const bar=add('progress','');bar.max=100;bar.value=percent;
  add('button','Cancelar',()=>api.cancel()).disabled=false;
 }
 add('p',status).setAttribute('role','status');
 add('button','Respaldo integral',()=>window.recoveryHome());
 add('button','Recuperar copia previa',recover);
 const details=add('details','');const title=document.createElement('summary');title.textContent='Historial local';details.append(title);
 for(const entry of history){const row=document.createElement('p');row.textContent=entry;details.append(row)}
}
async function check(manual=false){
 const now=Date.now();
 if(!info||phase||(!manual&&(ready||navigator.onLine===false||now<prefs[channel+'Until']||
    (now>=prefs[channel]&&now-prefs[channel]<6*hour)||now-lastAttempt<60000)))return render();
 phase='check';lastAttempt=now;status='Comprobando…';render();
 try{
  const {raw}=await api.check({channel});
  const parsed=parse(raw);
  offer=validate(parsed,channel,info);ready=false;prefs[channel]=now;
  log(offer?'Disponible '+offer.version:'Ya tienes la versión publicada.');
 }catch(e){offer=null;ready=false;log(e.message)}
 finally{phase='';render()}
}
async function transfer(){
 if(phase||!offer)return;
 phase=ready?'install':'download';percent=0;status=ready?'Protegiendo perfiles y grabaciones…':'Descargando…';render();
 try{
  if(!ready){
   await api.download(offer);ready=true;log('APK verificado. Puedes instalarlo.');
  }else{
   try{await checkpoint()}catch(e){throw Error('No se pudo proteger el progreso. Revisa el espacio y exporta un respaldo. '+e.message)}
   status='Verificando de nuevo el APK…';render();
   const result=await api.install(offer);
   log(result.permission?'Autoriza a FALA en Android y vuelve a pulsar Instalar.':'Instalador abierto. Confirma en Android.');
  }
 }catch(e){ready=false;log(e.message||'No se completó la operación. Comprueba el espacio disponible.')}
 finally{phase='';render()}
}
// Publish a generation only after reading back and decoding every recovery set.
let store;
async function storage(){
 if(store)return store;
 const db=await new Promise((ok,no)=>{
  const req=indexedDB.open('fala-ota-backup',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('copies');
  req.onsuccess=()=>ok(req.result);req.onerror=()=>no(req.error);
 });
 return store=(method,...args)=>new Promise((ok,no)=>{
  const tx=db.transaction('copies','readwrite'),request=tx.objectStore('copies')[method](...args);
  tx.oncomplete=()=>ok(request.result);tx.onabort=()=>no(tx.error);
 });
}
async function checkpoint(){
 const db=await storage(),ids=[],r=window.FALA_RECOVERY;
 const previous=await db('get','index')||[];
 for(const id of await db('getAllKeys'))if(id!=='index'&&!previous.includes(id))await db('delete',id);
 await window.FALA_PERSONAL.protectUpdate(async(source,takes)=>{
  const session=r.prepareParts(source,takes),files=[];
  for(let i=0;i<session.parts.length;i++)files.push(await r.encodePart(session,i));
  await db('put',files,session.set);
  const copy=await r.decodeSet(await db('get',session.set));
  if(JSON.stringify(copy.record)!==JSON.stringify(source.record))throw Error('No se pudo verificar el perfil.');
  ids.push(session.set);
 });
 await db('put',ids,'index');
 for(const id of previous)await db('delete',id);
}
async function recover(){
 if(phase)return;
 phase='recover';render();
 try{
  const db=await storage(),ids=await db('get','index');
  if(!ids?.length)throw Error('Todavía no hay copia previa a la instalación.');
  for(const id of ids){
   const copy=await window.FALA_RECOVERY.decodeSet(await db('get',id));
   if(confirm('¿Recuperar '+copy.name+' con '+copy.voices.length+' grabaciones como nuevo perfil?')){
    await window.FALA_PERSONAL.restoreRecovery(copy);break;
   }
  }
 }catch(e){log(e.message)}finally{phase='';render()}
}
window.FALA_OTA={
 refresh(){setTimeout(render,0)},
 panel(){setTimeout(render,0);return '<article id="falaOTA"></article>'},
 async start(){
  try{info=await api.info()}catch(e){status=e.message;render();return}
  await api.addListener('progress',e=>{
   percent=e.percent;status=percent===100?'Verificando archivo y firma…':'Descargando '+percent+' %';
   const box=document.getElementById('falaOTA'),bar=box?.querySelector('progress');
   if(bar){bar.value=percent;box.querySelector('[role=status]').textContent=status}
  });
  window.addEventListener('online',()=>{if(!document.hidden)return check()});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)return check()});
  setInterval(()=>{if(!document.hidden)return check()},15*60000);
  check();
 }
};
})();

// Opt-in foreground sync. Local progress + last acknowledged cloud link are the durable outbox.
// Never cache access tokens, duplicate educational records, or upload voice.
(()=>{'use strict';
const MIN=60000, intervalValues=[5,15,30,60], kinds=['same','push','pulled','remote','conflict','auth','account','unlinked','blocked','retry','deferred'];
const defaults=()=>({schema:1,enabled:false,open:true,session:true,reconnect:true,resume:true,interval:15,last:0,success:0,retry:0,next:0,hold:'',pending:true,history:[]});
const labels={same:'Sin diferencias en esa comprobación',push:'Avance guardado',pulled:'Avance recuperado',remote:'Hay avance remoto: revisa Sincronizar ahora',conflict:'Conflicto: conserva los dos avances y revisa las diferencias',auth:'Autoriza Google manualmente',account:'Cuenta Google incorrecta',unlinked:'Vincula el perfil primero',blocked:'Sincronización pausada. Comprueba la red, las copias y los permisos antes de reintentar.',retry:'Pendiente: se reintentará',deferred:'Pausada temporalmente'};
function decode(raw){
 if(!raw)return defaults();
 try{
  const p=JSON.parse(raw),d=defaults();
  if(p.schema!==1)return d;
  for(const k of ['enabled','open','session','reconnect','resume','pending'])if(typeof p[k]==='boolean')d[k]=p[k];
  if(intervalValues.includes(p.interval))d.interval=p.interval;
  for(const k of ['last','success','next'])if(Number.isSafeInteger(p[k])&&p[k]>=0)d[k]=p[k];
  if(Number.isInteger(p.retry)&&p.retry>=0&&p.retry<=5)d.retry=p.retry;
  if(['remote','conflict','auth','account','unlinked','blocked'].includes(p.hold))d.hold=p.hold;
  if(Array.isArray(p.history))d.history=p.history.filter(x=>x&&kinds.includes(x.kind)&&Number.isSafeInteger(x.at)&&x.at>=0).slice(0,20);
  return d;
 }catch{return defaults()}
}
function result(state,r,now,revision){
 const kind=kinds.includes(r?.kind)?r.kind:'retry';
 const s={...state,last:now,history:[{kind,at:now},...state.history].slice(0,20)};
 if(['same','push','pulled'].includes(kind)){
  s.success=now;s.retry=0;s.hold='';s.next=now+s.interval*MIN;
  s.pending=kind==='pulled'||revision!==r.revision;
 }else if(kind==='retry'){
  if(s.retry===5)s.hold='blocked';s.retry=Math.min(5,s.retry+1);s.next=now+Math.min(15,2**(s.retry-1))*MIN;s.pending=true;
 }else if(kind==='deferred'){s.next=now+MIN}
 else{s.hold=kind;s.pending=true;s.next=now+s.interval*MIN}
 return s
}
if(typeof window==='undefined'){module.exports={defaults,decode,result,labels};return}
const key=id=>'fala-personal:autosync:v1:'+id;
let verified=null,started=false,running=false,requested=false,storageError=false;
const profile=()=>window.FALA_PERSONAL?.cloudIdentity?.()||null;
function state(id=profile()){
 if(!id)return defaults();
 try{return decode(localStorage.getItem(key(id)))}catch{storageError=true;return defaults()}
}
function persist(id,s){
 if(!id)return false;
 try{localStorage.setItem(key(id),JSON.stringify(s));storageError=false;return true}
 catch{storageError=true;return false}
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
function status(s){
 if(storageError)return 'No se pudieron guardar los ajustes. Usa la sincronización manual.';
 if(navigator.onLine===false)return 'Sin conexión. Avances guardados en este dispositivo.'
 if(window.FALA_DRIVE?.connected&&!window.FALA_DRIVE.connected())return 'Reconexión necesaria.'
 if(!s.enabled&&!s.hold)return verified===profile()&&!s.pending&&s.success?'Progreso sincronizado. AutoSync desactivado.':'Sincronización manual. Avance guardado aquí.'
 if(running)return 'Sincronizando sin detener tu estudio…';
 if(s.hold)return labels[s.hold];
 if(navigator.onLine===false)return 'Sin conexión. Tu progreso permanece guardado.';
 if(s.retry)return 'Pendiente. Próximo intento tras '+new Date(s.next).toLocaleTimeString('es-PE')+'.';
 return s.pending||verified!==profile()?'Cambios pendientes de comprobar.':'Progreso sincronizado.';
}
async function indicator(){
 const el=document.getElementById('syncIndicator'),drive=window.FALA_DRIVE
 if(!el||!drive?.connected)return
 try{
  const link=await window.FALA_PERSONAL.readCloudLink(),s=state()
  el.textContent=navigator.onLine===false?'Sin conexión · Avances guardados en este dispositivo':
   running?'Sincronizando':s.hold==='conflict'?'Conflicto pendiente de resolver':
   !drive.connected()?(link||drive.returning()?'Reconexión necesaria':'Conectar con Google'):
   !link?'Perfil pendiente de vinculación':!drive.matches(link.account)?'Revisar cuenta de Google':s.hold?labels[s.hold]:
   verified===profile()&&!s.pending&&s.success&&!storageError?'Progreso sincronizado':'Cambios pendientes de comprobar'
 }catch{el.textContent='Revisar vínculo de Google'}
}
function render(){
 void indicator()
 const s=state(),el=document.getElementById('falaAutoStatus');
 const enabled=document.getElementById('falaAutoEnabled');if(enabled)enabled.checked=s.enabled;
 if(el)el.textContent=status(s);
 const pending=document.getElementById('falaPending');if(pending)pending.textContent=pendingLabel(s);
 const retryButton=document.getElementById('autoRetry');if(retryButton)retryButton.hidden=!s.enabled;
 const time=document.getElementById('falaAutoTime');if(time)time.textContent=s.success?new Date(s.success).toLocaleString('es-PE'):'Sin confirmación';
 const h=document.getElementById('falaAutoHistory');if(h)h.textContent=s.history.map(x=>new Date(x.at).toLocaleString('es-PE')+' · '+labels[x.kind]).join('\n')||'Sin comprobaciones registradas.';
}
function pendingLabel(s){
 return s.pending||verified!==profile()?'Por comprobar':'Sin cambios detectados';
}
function panel(){
 const s=state();
 const toggle=(key,label)=>`<label class="syncSwitch"><span>${label}</span>
 <input type="checkbox" role="switch" ${key==='enabled'?'id="falaAutoEnabled"':''} ${s[key]?'checked':''}
 onchange="FALA_AUTOSYNC.setting('${key}',this.checked)"></label>`;
 return `<article id="autoCard" hidden>
 <div class="panelTitle"><span><svg aria-hidden="true" width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10a8 8 0 0 1 14-3l2 3m0-6v6h-6M20 14a8 8 0 0 1-14 3l-2-3m0 6v-6h6"/></svg></span><h2>AutoSync</h2></div>
 ${toggle('enabled','Sincronización automática')}
 <p id="falaAutoStatus" role="status">${esc(status(s))}</p>
 <label class="frequency">Frecuencia<select onchange="FALA_AUTOSYNC.setting('interval',Number(this.value))">
 ${intervalValues.map(v=>`<option value="${v}" ${s.interval===v?'selected':''}>Cada ${v} min</option>`).join('')}</select></label>
 <dl><dt>Última sincronización</dt><dd id="falaAutoTime"></dd><dt>Cambios locales</dt><dd id="falaPending">${pendingLabel(s)}</dd></dl>
 <details><summary>Historial de sincronización</summary><pre id="falaAutoHistory"></pre></details>
 <details><summary>Cuándo sincronizar</summary><p>Solo mientras FALA está abierta. Los cambios remotos se aplican al sincronizar manualmente.</p>
 ${toggle('open','Al abrir')}${toggle('session','Al completar una sesión')}${toggle('reconnect','Al recuperar conexión')}${toggle('resume','Al volver a FALA')}
 <button id="autoRetry" onclick="FALA_AUTOSYNC.retry()">Reintentar ahora</button></details></article>`
}
function setting(k,v){
 const id=profile(),s=state(id);if(!id)return;
 if(k==='interval'){if(!intervalValues.includes(v))return;s.interval=v;s.next=Math.max(s.last+MIN,Date.now()+v*MIN)}
 else if(['enabled','open','session','reconnect','resume'].includes(k)&&typeof v==='boolean'){
  if(k==='enabled'&&v&&!s.enabled&&!confirm('¿Permitir que FALA compruebe y suba el progreso educativo de este perfil a su cuenta de Drive vinculada, sin pedir confirmación cada vez? No incluye voz.')){render();return}
  s[k]=v;if(k==='enabled'){s.hold='';s.retry=0;s.next=0;requested=v}
 }else return;
 if(!persist(id,s))requested=false;render();if(k==='enabled'&&v)void tick();
}
function changed(){
 if(!started)return;
 const id=profile(),s=state(id);if(!s.pending){s.pending=true;persist(id,s);render()}
}
function event(name){const s=state();if(s.enabled&&s[name]){requested=true;void tick()}}
function retry(){
 const id=profile(),s=state(id);if(!s.enabled)return;
 s.hold='';s.retry=0;s.next=0;persist(id,s);requested=true;void tick()
}
function authorized(){
 const id=profile(),s=state(id);if(!s.enabled)return;
 if(['auth','account'].includes(s.hold)){s.hold='';s.next=0;s.retry=0;persist(id,s)}
 requested=true;void tick()
}
function linked(){
 const id=profile(),s=state(id);if(s.enabled){s.hold='';s.next=0;s.retry=0;persist(id,s);requested=true;void tick()}
}
function disable(){const id=profile(),s=state(id);s.enabled=false;requested=false;persist(id,s);render()}
function manualResult(id,r){
 if(!id||profile()!==id)return;
 const s=state(id);
 if(r?.kind==='deferred')return;
 verified=['same','push'].includes(r?.kind)?id:null
 persist(id,result(s,r,Date.now(),window.FALA_PERSONAL.cloudRevision()));render()
}
async function tick(){
 if(!started||running||document.hidden||navigator.onLine===false||!window.FALA_DRIVE?.autoSync){render();return}
 const id=profile(),s=state(id),now=Date.now();if(!id||storageError||!s.enabled||s.hold)return render();
 // Keep the event queued through minimum spacing and backoff.
 if(now<s.last+MIN||now<s.next&&(!requested||s.retry))return;
 running=true;requested=false;render();
 const allowed=()=>profile()===id&&!storageError&&state(id).enabled&&!document.hidden&&navigator.onLine!==false;
 try{
  const r=await window.FALA_DRIVE.autoSync(allowed);
  verified=['same','push'].includes(r?.kind)?id:null
  // Never turn a disabled profile back on or write status into a different profile.
  const current=state(id);if(profile()===id&&current.enabled)persist(id,result(current,r,Date.now(),window.FALA_PERSONAL.cloudRevision()))
 }catch{const current=state(id);if(profile()===id&&current.enabled)persist(id,result(current,{kind:'retry'},Date.now(),null))}
 finally{running=false;render()}
}
function start(){
 if(started)return;started=true;
 const id=profile(),s=state(id);
 if(s.enabled){
  if(s.open){
   if(s.hold==='auth'&&window.FALA_NATIVE?.google&&Date.now()-s.last>=MIN){
    s.hold='';s.next=0;persist(id,s)
   }
   requested=true;void tick()
  }
  else if(!s.next){s.next=Date.now()+s.interval*MIN;persist(id,s)}
 }
 window.addEventListener('offline',()=>{verified=null;render()});
 window.addEventListener('online',()=>{render();event('reconnect')});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)event('resume')});
 setInterval(tick,30000);
}
window.FALA_AUTOSYNC={invalidate:()=>{verified=null;render()},conflicted:()=>state().hold==='conflict',render,panel,setting,changed,sessionComplete:()=>event('session'),retry,authorized,linked,disable,manualResult,start,tick};
})();

// FALA_BOOT_V1 · FALA_CACHE_RELEASE_38 · portable personal adapter
(()=>{'use strict';
const keys=new Set(['fala01','falaTests','falaStories','falaProfile','falaMed','falaG','falaMemory1','falaAnalytics1','falaAnalyticsMode','falaBeforeImport','falaAccountProfile','falaDiagnostic1','falaCheckpoints1','falaOral1','falaRecall1','falaLanguage1','falaAdvanced1','falaSpeaking1','falaAssessment1']);
const KEY='fala-personal:v1',REG='fala-personal:profiles:v1',max=8_000_000,app=document.getElementById('app');
const empty=()=>({schema:1,revision:0,data:{}});
const plain=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
const validId=id=>typeof id==='string'&&/^(primary|[a-f0-9]{32})$/.test(id);
const validName=name=>typeof name==='string'&&name.trim()===name&&name.length>=1&&name.length<=60&&!/[\u0000-\u001f\u007f]/.test(name);
const profileKey=id=>id==='primary'?KEY:KEY+':'+id;
const checkpointKey=id=>profileKey(id)+':checkpoint';
function decode(raw){if(raw==null)return null;if(typeof raw!=='string'||raw.length>max)throw Error('Copia demasiado grande');const r=JSON.parse(raw);
if(r.schema!==1||!Number.isSafeInteger(r.revision)||r.revision<0||!plain(r.data))throw Error('Copia no válida');
for(const [key,value] of Object.entries(r.data)){if(!keys.has(key)||typeof value!=='string')throw Error('Dato no válido');if(key==='falaAnalyticsMode'){if(!['training','exam'].includes(value))throw Error('Modo no válido')}else {const parsed=JSON.parse(value);if(key==='falaTests'){if(!Array.isArray(parsed))throw Error('Evaluaciones no válidas')}else if(!plain(parsed))throw Error('Dato no válido');if(key==='fala01'&&Object.entries(parsed).some(([k,v])=>!/^\d{1,3}$/.test(k)||String(+k)!==k||+k>=156||!plain(v)||!Array.isArray(v.a)||typeof v.txt!=='string'))throw Error('Lección no válida')}}
return r}
function decodeRegistry(raw){if(raw==null)return null;if(typeof raw!=='string'||raw.length>30_000)throw Error('Lista de perfiles no válida');const r=JSON.parse(raw);
if(r.schema!==1||!Number.isSafeInteger(r.revision)||r.revision<0||!Array.isArray(r.profiles)||r.profiles.length<1||r.profiles.length>20||r.profiles.some(p=>!plain(p)||!validId(p.id)||!validName(p.name))||new Set(r.profiles.map(p=>p.id)).size!==r.profiles.length||!r.profiles.some(p=>p.id==='primary')||!r.profiles.some(p=>p.id===r.active))throw Error('Lista de perfiles no válida');
return r}
function choose(a,b){if(!a)return b;if(!b)return a;if(a.revision===b.revision&&JSON.stringify(a)!==JSON.stringify(b))throw Error('Existen dos copias distintas con la misma revisión. No se sobrescribió ninguna.');return a.revision>=b.revision?a:b}
let record,registry,currentKey,queue=Promise.resolve(),native=window.FALA_NATIVE,failed=false,checkpointWarning=false,checkpoint=null,checkpointTask=null,locked=false,busy=false,staging=null,exporting=false;
const status=()=>failed?'No se pudo proteger un cambio. Exporta tu progreso y recarga.':checkpointWarning?'Datos guardados; no se pudo actualizar la copia automática. Exporta un respaldo externo.':'Datos guardados en este dispositivo';
const show=()=>document.querySelectorAll('[data-sync-status]').forEach(e=>e.textContent=status());
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const activeProfile=()=>registry.profiles.find(p=>p.id===registry.active);
function mirror(key,serial){if(native)queue=queue.catch(()=>{}).then(()=>native.write(serial,key)).then(()=>{show()},()=>{failed=true;show()})}
async function flush(){await queue;if(failed)throw Error('No se pudo completar el guardado. Exporta y recarga antes de cambiar de perfil.')}
async function reconcile(key,parser){const local=localStorage.getItem(key),remote=native?await native.read(key):null;
const chosen=choose(parser(local),parser(remote));if(!chosen)return null;const serial=JSON.stringify(chosen);if(local!==serial)localStorage.setItem(key,serial);if(native&&remote!==serial)mirror(key,serial);return chosen}
function guard(){if(locked||localStorage.getItem(REG)!==JSON.stringify(registry)||localStorage.getItem(currentKey)!==JSON.stringify(record)){failed=true;show();throw Error('Otra pestaña modificó tu progreso o perfil. Recarga antes de continuar.')}}
function commit(next){guard();const serial=JSON.stringify(next);if(serial.length>max)throw Error('Tamaño máximo de copia excedido');localStorage.setItem(currentKey,serial);record=next;mirror(currentKey,serial);scheduleCheckpoint();window.FALA_AUTOSYNC?.changed()}
function change(k,v){if(!keys.has(k))throw Error('Clave desconocida');let data={...(staging||record.data)};if(v===null){if(!(k in data))return;delete data[k]}else{v=String(v);if(data[k]===v)return;data[k]=v}if(staging){staging=data;return}commit({schema:1,revision:record.revision+1,data})}
function atomicImport(action){guard();if(staging)throw Error('Importación en curso');staging={...record.data};try{action();const next=staging;staging=null;commit({schema:1,revision:record.revision+1,data:next})}catch(e){staging=null;alert('No se completó la importación. Se volverá a cargar el último estado guardado.');window.location.reload();throw e}}
const getCheckpoint=async id=>native?await native.read(checkpointKey(id)):localStorage.getItem(checkpointKey(id));
function decodeCheckpoint(raw){if(raw==null)return null;const v=JSON.parse(raw);if(v.schema!==1||!Number.isFinite(Date.parse(v.createdAt))||!decode(JSON.stringify(v.record)))throw Error('Punto de recuperación no válido');return v}
function scheduleCheckpoint(){if(checkpointTask||checkpoint?.createdAt.slice(0,10)===new Date().toISOString().slice(0,10))return;checkpointTask=updateCheckpoint().finally(()=>{checkpointTask=null})}
async function updateCheckpoint(){
 const id=registry.active,source=record;
 try{checkpoint=decodeCheckpoint(await getCheckpoint(id));
 if(!Object.keys(source.data).length||checkpoint?.createdAt.slice(0,10)===new Date().toISOString().slice(0,10))return;
 const value={schema:1,createdAt:new Date().toISOString(),record:source};
 const raw=JSON.stringify(value);if(native)await native.write(raw,checkpointKey(id));else localStorage.setItem(checkpointKey(id),raw);checkpoint=value;
 }catch{checkpointWarning=true;show()}
}
// Local-only companion. Never part of a cloud record or a Drive export.
let notebook=null
const bookKey=key=>key+':notebook:v1'
function decodeBook(raw){
 if(raw==null)return null
 const b=JSON.parse(raw)
 if(!plain(b)||b.schema!==1||!Number.isSafeInteger(b.revision)||b.revision<0||!plain(b.data)||raw.length>1000000)throw Error('Cuaderno incompatible. Conserva el respaldo.')
 return b
}
function writeBook(data){
 guard()
 const key=bookKey(currentKey)
 if(localStorage.getItem(key)!==(notebook?JSON.stringify(notebook):null))throw Error('Recarga para revisar otra edición del cuaderno.')
 const serial=JSON.stringify({schema:1,revision:(notebook?.revision||0)+1,data})
 const next=decodeBook(serial)
 localStorage.setItem(key,serial);notebook=next;mirror(key,serial)
}
function beforeSwitch(){for(const fn of ['studyLeave','advancedStop','languagePause','recallPause','oralPause'])if(typeof window[fn]==='function')window[fn]()}
async function finish(next){guard();await flush();if(checkpointTask)await checkpointTask;guard();const serial=JSON.stringify(next);localStorage.setItem(REG,serial);locked=true;mirror(REG,serial);await flush();window.location.reload()}
function inputName(){return document.getElementById('falaProfileName')?.value?.trim()||''}
async function profileAction(action){if(busy||exporting)return;busy=true;try{beforeSwitch();await window.FALA_VOICE?.flush();await flush();guard();await action()}catch(e){alert(e.message||'No se pudo modificar el perfil. El progreso anterior se conserva.')}finally{busy=false}}
async function switchProfile(id){return profileAction(async()=>{if(id===registry.active)return;if(!registry.profiles.some(p=>p.id===id))throw Error('Perfil no válido');if(!await reconcile(profileKey(id),decode))throw Error('No se encontró el progreso del perfil. No se sustituirá por uno vacío.');await finish({...registry,revision:registry.revision+1,active:id})})}
async function addProfile(name,data=empty(),cloudLink=null){
 if(!validName(name))throw Error('Escribe un nombre de 1 a 60 caracteres.');
 if(registry.profiles.length>=20)throw Error('Máximo de 20 perfiles locales.');
 guard();const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
 const key=profileKey(id);if(localStorage.getItem(key)!==null||native&&await native.read(key)!==null)throw Error('Identificador en uso. Reintenta.');
 const serial=JSON.stringify(data);decode(serial);localStorage.setItem(key,serial);mirror(key,serial);await flush();
 if(cloudLink)await writeCloudLinkFor(id,cloudLink);
 await finish({...registry,revision:registry.revision+1,active:id,profiles:[...registry.profiles,{id,name}]})
}
async function createProfile(name=inputName()){return profileAction(()=>addProfile(name))}
async function renameProfile(name=inputName()){return profileAction(async()=>{if(!validName(name))throw Error('Escribe un nombre de 1 a 60 caracteres.');await finish({...registry,revision:registry.revision+1,profiles:registry.profiles.map(p=>p.id===registry.active?{...p,name}:p)})})}
async function digest(value){const data=new TextEncoder().encode(value);return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),x=>x.toString(16).padStart(2,'0')).join('')}
async function makeBundle(data=record,name=activeProfile().name){const payload={name,record:data};return {schema:3,kind:'fala-personal-profile',exportedAt:new Date().toISOString(),payload,sha256:await digest(JSON.stringify(payload))}}
async function importBundle(raw){if(typeof raw!=='string'||raw.length>10_000_000)throw Error('Archivo demasiado grande.');const bundle=JSON.parse(raw);if(bundle.schema!==3||bundle.kind!=='fala-personal-profile'||!plain(bundle.payload)||await digest(JSON.stringify(bundle.payload))!==bundle.sha256)throw Error('Formato o integridad de copia no válidos.');
 const payload=bundle.payload;if(!validName(payload.name))throw Error('Nombre de perfil no válido.');const data=decode(JSON.stringify(payload.record));if(!data)throw Error('Falta el progreso del perfil.');if(window.validatePortableRecord&&!window.validatePortableRecord(data.data))throw Error('La copia contiene apartados educativos no válidos.');return {name:payload.name,record:data}}
async function restoreBundleText(raw){const copy=await importBundle(raw);if(!confirm('¿Recuperar '+copy.name+' como un perfil adicional? No se reemplazará ningún progreso.'))return false;let restored=false;await profileAction(async()=>{await addProfile(copy.name,copy.record);restored=true});return restored}
async function restoreBundle(el){if(!el.files?.length)return;const file=el.files[0];try{if(file.size>40_000_000)throw Error('Archivo demasiado grande.');await restoreBundleText(await file.text())}catch(e){alert(e.message||'No se pudo abrir el archivo.')}finally{el.value=''}}
async function recoverCheckpoint(){return profileAction(async()=>{const copy=decodeCheckpoint(await getCheckpoint(registry.active));if(!copy)throw Error('No hay punto de recuperación.');if(!confirm('¿Recuperar la copia de '+new Date(copy.createdAt).toLocaleString('es-PE')+' en un nuevo perfil?'))return;await addProfile((activeProfile().name+' (recuperado)').slice(0,60),copy.record)})}
const cloudKey=id=>profileKey(id)+':cloud:v1';
async function linkedProfile(account,series){
 for(const p of registry.profiles){
  const link=await readCloudLink(p.id)
  if(link?.account===account&&link.series===series)return p
 }
}
async function readCloudLink(id=registry.active){
 const key=cloudKey(id),local=localStorage.getItem(key),remote=native?await native.read(key):null;
 if(local&&remote&&local!==remote)throw Error('El vínculo Google tiene copias diferentes. Desvincula y vuelve a vincular.');
 const raw=local||remote;if(!raw)return null;const link=JSON.parse(raw);if(!window.FALA_CLOUD.validLink(link))throw Error('Vínculo Google no válido.');return link
}
async function writeCloudLinkFor(id,link){
 if(!window.FALA_CLOUD.validLink(link))throw Error('Vínculo Google no válido.');
 const key=cloudKey(id),raw=JSON.stringify(link);if(native)await native.write(raw,key);localStorage.setItem(key,raw)
}
async function writeCloudLink(link,id=registry.active){guard();await flush();if(registry.active!==id)throw Error("El perfil cambió");guard();await writeCloudLinkFor(id,link)}
async function unlinkCloud(){guard();if(native)await native.remove(cloudKey(registry.active));localStorage.removeItem(cloudKey(registry.active))}
// Read a durable snapshot without stopping any timer or recording.
function cloudIdentity(){return registry?.active||null}
function cloudAssert(id){if(!id||registry.active!==id||locked||busy||exporting||staging)throw Error('Perfil ocupado o cambiado. Reintenta.');guard()}
function cloudRevision(){return record?.revision??null}
async function cloudSnapshot(automatic=false,id=registry.active){
 if(automatic)cloudAssert(id);else {if(busy||exporting)throw Error('Operación en curso.');beforeSwitch()}
 await flush();if(automatic)cloudAssert(id);else guard();
 return {name:activeProfile().name,record:JSON.parse(JSON.stringify(record))}
}
function checkPractice(){
 if(window.hasActivePractice?.())throw Error('Termina la práctica antes de recuperar el progreso.')
}
async function restoreCloud(data,link=null){
 checkPractice()
 let result=false;await profileAction(async()=>{const d=decode(JSON.stringify(data.record));if(!d||window.validatePortableRecord&&!window.validatePortableRecord(d.data))throw Error('Progreso de nube no válido.');await addProfile(data.name,d,link);result=true});return result
}
async function applyIntegration(base,remote,link,expectedHash,previewHash){
 if(await window.FALA_CLOUD.dataHash(remote)!==link.dataHash)throw Error('Referencia remota no válida.')
 const merged=base===null?window.FALA_CLOUD.combineIndependent(record,remote):window.FALA_CLOUD.integrate(base,record,remote)
 if(await window.FALA_CLOUD.dataHash(merged)!==previewHash)throw Error('El progreso cambió. Revisa las diferencias.')
 return applyCloud({record:merged},link,expectedHash,previewHash)
}
async function applyCloud(data,link,expectedHash,previewHash=link.dataHash){
 checkPractice()
 let result=false;await profileAction(async()=>{
  const d=decode(JSON.stringify(data.record));if(!d||window.validatePortableRecord&&!window.validatePortableRecord(d.data))throw Error('Progreso de nube no válido.');
  if(await window.FALA_CLOUD.dataHash(record)!==expectedHash)throw Error('Tu progreso cambió durante la sincronización. No se aplicó ningún cambio.');
  if(await window.FALA_CLOUD.dataHash(d)!==previewHash)throw Error('El destino no coincide con la versión de nube.');
  if(checkpointTask)await checkpointTask;
  const prior={schema:1,createdAt:new Date().toISOString(),record};const raw=JSON.stringify(prior);
  if(native)await native.write(raw,checkpointKey(registry.active));else localStorage.setItem(checkpointKey(registry.active),raw);
  checkpoint=prior;guard();
  const unchanged=record;if(await window.FALA_CLOUD.dataHash(unchanged)!==expectedHash||record!==unchanged)throw Error('Tu progreso cambió. No se aplicó la nube.');
  checkPractice();commit({schema:1,revision:record.revision+1,data:d.data});locked=true;try{await flush();await writeCloudLinkFor(registry.active,link);result=true}finally{window.location.reload()}
 });return result
}
async function protectUpdate(save){
 const snapshot=await captureRecovery();
 guard();
 const profiles=decodeRegistry(localStorage.getItem(REG)).profiles;
 for(const {name,id} of profiles){
  const data=await reconcile(profileKey(id),decode);
  if(!data)throw Error('Falta un perfil. Revisa los respaldos.');
  await save({name,record:data,notebook:await reconcile(bookKey(profileKey(id)),decodeBook),checkpoint:decodeCheckpoint(await getCheckpoint(id))},await window.FALA_VOICE.listForCheckpoint(id));
 }
 await flush();guard();
 if(notebook!==snapshot.notebook||record.revision!==snapshot.record.revision||busy||exporting)throw Error('El progreso cambió. Reintenta desde ajustes.');
}
async function captureRecovery(){
 if(busy||exporting)throw Error('Operación en curso.');beforeSwitch();await window.FALA_VOICE?.flush();await flush();if(checkpointTask)await checkpointTask;guard();
 return {name:activeProfile().name,record:JSON.parse(JSON.stringify(record)),notebook,checkpoint:decodeCheckpoint(await getCheckpoint(registry.active))}
}
function recoveredProfile(setId){
 if(/^[a-f0-9]{32}$/.test(setId))return registry.profiles.find(p=>p.recoveredSet===setId)
}
const pendingRestore=REG+':recovery'
async function restoreRecovery(copy){
 const locks=window.navigator?.locks
 return locks?locks.request(pendingRestore,()=>stageRecovery(copy)):stageRecovery(copy)
}
async function stageRecovery(copy){
 checkPractice()
 let restored=false;
 await profileAction(async()=>{
  if(!validName(copy.name)||registry.profiles.length>=20)throw Error('Nombre no válido o máximo de 20 perfiles alcanzado.');
  const data=decode(JSON.stringify(copy.record)),point=copy.checkpoint?decodeCheckpoint(JSON.stringify(copy.checkpoint)):null;
  if(!data||window.validatePortableRecord&&!window.validatePortableRecord(data.data))throw Error('Progreso no válido.');
  if(point&&window.validatePortableRecord&&!window.validatePortableRecord(point.record.data))throw Error('Punto de recuperación no válido.');
  const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join(''),key=profileKey(id),pointKey=checkpointKey(id);
  guard();if(localStorage.getItem(key)!==null||native&&await native.read(key)!==null)throw Error('Destino en uso.');
  const extra=copy.notebook?decodeBook(JSON.stringify(copy.notebook)):null
  if(extra&&(!window.Academy?.validBook(extra.data)||localStorage.getItem(bookKey(key))!==null||native&&await native.read(bookKey(key))!==null))throw Error('Cuaderno no válido o destino ocupado.')
  let voicesWritten=false,localWritten=false;
  try{
   localStorage.setItem(pendingRestore,id)
   localStorage.setItem(key,JSON.stringify(data));localWritten=true;mirror(key,JSON.stringify(data));
   if(extra){localStorage.setItem(bookKey(key),JSON.stringify(extra));mirror(bookKey(key),JSON.stringify(extra))}
   if(point){const raw=JSON.stringify(point);if(native)await native.write(raw,pointKey);else localStorage.setItem(pointKey,raw)}
   await flush();await window.FALA_VOICE.importForRecovery(id,copy.voices);voicesWritten=true;
   checkPractice();guard()
   if(checkpointTask)await checkpointTask
   if(!await getCheckpoint(registry.active)&&Object.keys(record.data).length){
    const previous=JSON.stringify({schema:1,createdAt:new Date().toISOString(),record})
    if(native)await native.write(previous,checkpointKey(registry.active))
    else localStorage.setItem(checkpointKey(registry.active),previous)
    if(await getCheckpoint(registry.active)!==previous)throw Error('No se verificó el punto previo.')
   }
   if(copy.courses)await window.FALA_ROOM.restore(id,copy.courses)
   const entry={id,name:copy.name}
   if(/^[a-f0-9]{32}$/.test(copy.setId))entry.recoveredSet=copy.setId
   checkPractice()
   await finish({...registry,revision:registry.revision+1,active:id,profiles:[...registry.profiles,entry]});restored=true
  }catch(e){
   // Never remove a profile if registration was published, even if a replica write failed.
   let published=true;try{published=!!decodeRegistry(localStorage.getItem(REG))?.profiles.some(p=>p.id===id)}catch{}
   if(!published){try{if(voicesWritten)await window.FALA_VOICE.discardRecovery(id)}catch{}try{if(localWritten){if(extra){localStorage.removeItem(bookKey(key));if(native?.remove)await native.remove(bookKey(key))}localStorage.removeItem(key);localStorage.removeItem(pointKey);if(native?.remove){await native.remove(key);await native.remove(pointKey)}}}catch{}}
   throw e
  }finally{
   if(localStorage.getItem(pendingRestore)===id)localStorage.removeItem(pendingRestore)
  }
 });return restored
}
function panel(){
 const options=registry.profiles.map(p=>`<option value="${p.id}" ${p.id===registry.active?'selected':''}>${esc(p.name)}</option>`).join('')
 return `<div class="cloudLayout">
 <article id="accountPanel"><h2>Perfil local</h2>
 <p data-sync-status role="status">${esc(status())}</p>
 <label for="falaProfileSelect">Perfil activo</label><select id="falaProfileSelect">${options}</select>
 <button class="cta" onclick="FALA_PERSONAL.switchProfile(document.getElementById('falaProfileSelect').value)">Cambiar perfil</button>
 <p>Los perfiles guardan avances por separado en este dispositivo. No tienen contraseña.</p>
 <label for="falaProfileName">Nuevo nombre</label>
 <input id="falaProfileName" maxlength="60" autocomplete="off" placeholder="Nombre del perfil">
 <div class="actionGrid"><button onclick="FALA_PERSONAL.createProfile()">Crear perfil</button>
 <button onclick="FALA_PERSONAL.renameProfile()">Renombrar actual</button></div></article>
 <article id="profileCopies"><h2>Copias locales</h2>
 <p>Conserva una copia fuera del dispositivo. Para incluir tus grabaciones usa el respaldo integral.</p>
 <button class="cta" onclick="recoveryHome()">Respaldo integral</button>
 <button onclick="FALA_PERSONAL.exportProfile()">Exportar perfil completo</button>
 <button onclick="document.getElementById('falaProfileFile').click()">Recuperar perfil desde archivo</button>
 <input hidden id="falaProfileFile" type="file" accept=".json,application/json" onchange="FALA_PERSONAL.restoreBundle(this)">
 <p data-export-status role="status"></p>
 ${checkpoint?'<p>Último punto automático · '+esc(new Date(checkpoint.createdAt).toLocaleString('es-PE'))+'</p><button onclick="FALA_PERSONAL.recoverCheckpoint()">Recuperar como nuevo perfil</button>':'<p>Se crea un punto automático al guardar o abrir FALA, una vez al día.</p>'}
 <details id="legacyCopies"><summary>Copias educativas anteriores</summary><button onclick="FALA_PERSONAL.exportBackup()">Exportar progreso compatible</button></details>
 </article></div>`
}
function exportStatus(message){document.querySelectorAll('[data-export-status]').forEach(e=>e.textContent=message)}
async function exportFile(makeValue){if(exporting||busy)return;exporting=true;try{exportStatus('Preparando copia…');const value=JSON.stringify(await makeValue());const filename='FALA-'+new Date().toISOString().slice(0,10)+'.json';if(native){await queue;const result=await native.save(filename,value);const message=result.saved===true?'Copia guardada: '+filename:result.saved===false?'Guardado cancelado. Tu progreso se conserva.':'Comprueba que guardaste el archivo desde el menú de compartir.';exportStatus(message);alert(message)}else{const a=document.createElement('a'),u=URL.createObjectURL(new Blob([value],{type:'application/json'}));a.href=u;a.download=filename;document.body.append(a);try{a.click()}finally{a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)}exportStatus('Descarga solicitada: '+filename)}
 }catch(e){console.error('FALA backup failed',e?.message);const message='No se pudo exportar. Intenta nuevamente; tus datos siguen en este dispositivo.';exportStatus(message);alert(message)}finally{exporting=false}}
const exportBackup=()=>exportFile(()=>window.snapshot());
const exportProfile=()=>exportFile(()=>makeBundle());
async function recoveryScreen(){
 if(!currentKey)return;const choices=[],name=registry?activeProfile().name:"Mi perfil";
 try{const v=decode(localStorage.getItem(currentKey));if(v)choices.push({label:'Copia local',record:v})}catch{}
 if(native)try{const v=decode(await native.read(currentKey));if(v)choices.push({label:'Réplica del dispositivo',record:v})}catch{}
 try{const v=decodeCheckpoint(await getCheckpoint(registry?.active||"primary"));if(v)choices.push({label:'Punto automático '+new Date(v.createdAt).toLocaleString('es-PE'),record:v.record})}catch{}
 if(!choices.length)return;
 const article=document.createElement('article');const title=document.createElement('h2');title.textContent='Copias legibles encontradas';article.append(title);
 for(const choice of choices){const b=document.createElement('button');b.textContent='Exportar '+choice.label+' (rev. '+choice.record.revision+')';b.onclick=()=>exportFile(()=>makeBundle(choice.record,name));article.append(b)}
 app.append(article)
}
function welcome(){
 if(document.getElementById('falaWelcome'))return
 const dialog=document.createElement('dialog')
 dialog.id='falaWelcome'
 dialog.setAttribute('aria-labelledby','welcomeTitle')
 dialog.innerHTML=`<img src="./rio.svg" width="540" height="340" alt="">
 <div><small lang="pt-BR">FALA · Português Brasileiro</small>
 <h1 id="welcomeTitle" lang="pt-BR">Olá!</h1>
 <p>Estudia sin cuenta. En Mis cursos puedes continuar, elegir objetivo y tiempo en Plan del día o hacer un diagnóstico opcional. Para recuperar un perfil vinculado, usa Google. Si tienes un ZIP, usa Respaldo integral desde Ajustes.</p>
 ${!native&&window.FALA_DRIVE.available()?'<label><input type="checkbox" id="welcomeRemember"> Recordar mi correo en este dispositivo</label>':''}
 <button class="cta" id="welcomeGoogle">Continuar con Google</button>
 <button id="welcomeLocal">Continuar sin cuenta</button>
 <p id="welcomeNote" role="status"></p></div>`
 document.body.append(dialog)
 const google=dialog.querySelector('#welcomeGoogle'),note=dialog.querySelector('#welcomeNote')
 function network(){
  const offline=navigator.onLine===false
  google.disabled=offline||!window.FALA_DRIVE.available()
  note.textContent=offline?'Sin conexión. Puedes estudiar en este dispositivo.':
   google.disabled?'Google no está disponible en esta instalación. Puedes estudiar sin cuenta.':
   'Sin cuenta, tu avance queda aquí. Puedes conectar Google más adelante en Nube.'
 }
 function close(){
  window.removeEventListener('online',network)
  window.removeEventListener('offline',network)
  if(dialog.open)dialog.close()
  dialog.remove()
 }
 window.addEventListener('online',network)
 window.addEventListener('offline',network)
 network()
 google.onclick=()=>{
  const remember=dialog.querySelector('#welcomeRemember')?.checked
  close();window.go(2,4)
  const choice=document.getElementById('rememberDrive')
  if(choice&&remember)choice.checked=true
  window.FALA_DRIVE.begin()
 }
 dialog.querySelector('#welcomeLocal').onclick=()=>{close();window.Academy?.catalog()}
 dialog.oncancel=close
 if(dialog.showModal)dialog.showModal()
 else dialog.setAttribute('open','')
}
async function start(){
 try{
 registry=await reconcile(REG,decodeRegistry);currentKey=profileKey(registry?.active||'primary');
 record=await reconcile(currentKey,decode);
 const firstVisit=!registry&&!record;
 if(!record){if(registry)throw Error('No se encontró el perfil activo.');record=empty();localStorage.setItem(currentKey,JSON.stringify(record));mirror(currentKey,JSON.stringify(record))}
 if(!registry){let name;try{name=JSON.parse(record.data.falaAccountProfile||'{}').name}catch{}if(!validName(name))name='Mi perfil';registry={schema:1,revision:0,active:'primary',profiles:[{id:'primary',name}]};localStorage.setItem(REG,JSON.stringify(registry));mirror(REG,JSON.stringify(registry))}
 const pending=localStorage.getItem(pendingRestore)
 if(pending&&validId(pending)){
  if(registry.profiles.some(p=>p.id===pending))localStorage.removeItem(pendingRestore)
  else alert('Hay una recuperación en curso o interrumpida. Comprueba las otras pestañas. Si se interrumpió, vuelve a importar el respaldo en una copia nueva. El perfil incompleto no está activo.')
 }
 await queue;await updateCheckpoint();
 window.FALA_VOICE?.setProfile(registry.active);
 notebook=await reconcile(bookKey(currentKey),decodeBook)
 window.FALA_BOOK={read:()=>notebook?.data||{},write:writeBook}
 window.FALA_STORAGE={getItem:k=>(staging||record.data)[k]??null,setItem:(k,v)=>change(k,v),removeItem:k=>change(k,null)};
 window.FALA_SYNC={hasLegacy:()=>false,name:()=>esc(activeProfile().name),status:()=>esc(status()),panel};
 window.FALA_PERSONAL={profileId:()=>registry.active,profileName:()=>activeProfile().name,protectUpdate,exportBackup,exportProfile,createProfile,renameProfile,switchProfile,restoreBundle,restoreBundleText,recoverCheckpoint,atomicImport,makeBundle,importBundle,captureRecovery,restoreRecovery,recoveredProfile,linkedProfile,readCloudLink,writeCloudLink,unlinkCloud,cloudSnapshot,cloudIdentity,cloudAssert,cloudRevision,restoreCloud,applyIntegration,applyCloud:(data,link,hash)=>applyCloud(data,link,hash)};
 window.FALA_OTA?.start().catch(()=>{});
 let script=document.createElement('script');script.src='./fala-app.js';script.onload=()=>{window.Academy?.watch();window.FALA_AUTOSYNC?.start();if(firstVisit)welcome();else window.FALA_ROOM?.resume()};document.body.append(script);
 }catch(e){app.innerHTML='<article><h1>FALA</h1><p>No se pudo abrir el almacenamiento. No se sobrescribieron los datos. Conserva tu copia y vuelve a intentar.</p><button onclick="location.reload()">Reintentar</button></article>';console.error('FALA storage unavailable',e.message);try{await recoveryScreen()}catch{}}
}
start();
})();
