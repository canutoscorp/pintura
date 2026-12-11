/* Tres accesos recientes/frecuentes, por cuenta y dispositivo. No usa consultas ni temporizadores. */
(()=>{
 const box=document.getElementById('connectedQuickLinks');let profile=null,history=[];
 const roles=(...r)=>()=>r.includes(profile?.role),signed=()=>!!profile;
 const items=[
 ['horas','⏱ Registrar mis horas','horas',roles('worker','lead','admin')],['jornadas','📅 Ver mis jornadas','horas',roles('worker','lead','admin'),true],
 ['aprobaciones','✓ Revisar horas del equipo','aprobaciones',signed],['bitacora','📝 Bitácora','bitacora',roles('lead','admin')],['trabajo','🖌 Tipo de trabajo','trabajo',roles('lead','admin')],
 ['consultar','⌕ Consulta','consultar',signed],['buscar','🔎 Buscar colonia','buscar',signed],['express','🎨 Colores Express','express',roles('worker','lead','admin')],
 ['pendientes','⚠ Pendientes','pendientes',signed],['sherwin','🎨 Tiendas','sherwin',signed],
 ['panel','▦ Menú Principal','panel',roles('owner','admin')],['nomina','＄ Nómina','nomina',roles('owner','admin')],['casas','▣ Casas Pago','casas',roles('owner','admin')],
 ['visitas','📝 Bitácoras del equipo','visitas',roles('owner','admin')],['resumen','☀ Resumen del día','resumen',roles('owner','admin')],['mensajes','✉ Mensaje urgente','mensajes',roles('owner','admin')],
 ['usuarios','👥 Usuarios','usuarios',roles('admin')],['auditoria','☷ Historial privado','auditoria',roles('admin')],['acceso','🔐 Acceso a la página','acceso',roles('admin')],['respaldo','💾 Respaldo completo','respaldo',roles('admin')],['catalogo','📍 Colonias y tiendas','catalogo',roles('lead','admin')]
 ];
 const key=()=> 'lozano-quick-v1:'+(window.LP_STAGE_CONFIG?.url||'pintura')+':'+profile.id+':'+profile.role;
 const defaults={worker:['horas','jornadas','consultar'],lead:['bitacora','horas','trabajo'],owner:['nomina','casas','visitas'],admin:['bitacora','usuarios','nomina']};
 function render(){if(!box)return;box.hidden=!profile;if(!profile){box.replaceChildren();return;}const valid=items.filter(i=>i[3]()),counts=new Map();history=history.filter(e=>valid.some(i=>i[0]===e.id)&&Number.isFinite(e.at)&&e.at<=Date.now()+60000&&e.at>Date.now()-30*86400000).slice(-150);for(const e of history){const v=counts.get(e.id)||{count:0,last:0};counts.set(e.id,{count:v.count+1,last:Math.max(v.last,e.at)});}const preference=defaults[profile.role]||[],rank=i=>{const at=preference.indexOf(i[0]);return at<0?100+items.indexOf(i):at;};const chosen=valid.sort((a,b)=>(counts.get(b[0])?.count||0)-(counts.get(a[0])?.count||0)||(counts.get(b[0])?.last||0)-(counts.get(a[0])?.last||0)||rank(a)-rank(b)).slice(0,3);box.innerHTML='<strong>Accesos rápidos</strong>'+chosen.map(i=>'<button type="button" data-connected-route="'+i[2]+'"'+(i[4]?' data-history="true"':'')+'>'+i[1]+'</button>').join('');}
 function record(route,options={}){if(!profile||options.track===false)return;const id=route==='horas'&&options.history?'jornadas':route==='ubicaciones'?'buscar':route;if(!items.some(i=>i[0]===id&&i[3]()))return;history.push({id,at:Date.now()});history=history.slice(-150);try{localStorage.setItem(key(),JSON.stringify(history));}catch{}render();}
 window.addEventListener('lozano-auth-ready',e=>{profile=e.detail;history=[];try{const value=JSON.parse(localStorage.getItem(key())||'[]');if(Array.isArray(value))history=value.filter(x=>x&&typeof x.id==='string');}catch{}render();});
 window.addEventListener('lozano-auth-closed',()=>{profile=null;history=[];render();});window.LozanoQuick={record,render};
})();
