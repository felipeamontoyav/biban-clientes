<?php
/**
 * /pqr/ — Página de PQR de Hotel Roseliere.
 * Reutiliza el encabezado y el pie de /contacto/ (generados por Astro) y cambia solo el contenido,
 * así la página queda igual al resto del sitio aunque se vuelva a publicar.
 * Envío: /api/pqr.php (adjuntos opcionales: fotos y PDF; las fotos se reducen en el navegador antes de subir).
 */
header('Content-Type: text/html; charset=utf-8');
$shell = @file_get_contents(__DIR__ . '/../contacto/index.html');
$main = <<<'HTML'
<main id="contenido">
<section class="bg-amatista pb-14 pt-32 text-white lg:pt-40">
  <div class="wrap">
    <p class="eyebrow text-crema">PQR</p>
    <h1 class="mt-3 text-[clamp(40px,6vw,84px)] font-normal leading-none">Cuéntanos qué pasó</h1>
    <p class="mt-4 max-w-xl text-white/85">Si algo no salió como esperabas, queremos saberlo y ayudarte. Puedes hablar primero con nuestro equipo o dejar aquí tu petición, queja, reclamo, sugerencia o felicitación.</p>
  </div>
</section>
<section class="sec">
  <div class="wrap pqr-grid">
    <aside class="pqr-side">
      <div class="pqr-first">
        <p class="pqr-first-k">Antes de radicar</p>
        <h2 class="pqr-h2">¿Lo resolvemos conversando?</h2>
        <p class="pqr-first-p">Muchas situaciones se arreglan mejor hablando con una persona. Si estás en el hotel o es algo que podemos solucionar ahora, escríbenos y alguien de nuestro equipo te atiende de inmediato.</p>
        <a class="btn btn-outline text-amatista pqr-wa" href="https://wa.me/573004747694?text=Hola%2C%20necesito%20ayuda%20con%20una%20situaci%C3%B3n%20en%20Hotel%20Roseliere." target="_blank" rel="noopener" data-track="pqr-whatsapp">Hablar con el equipo por WhatsApp</a>
        <p class="pqr-first-s">Si prefieres dejar constancia formal, este formulario es el canal para radicar tu PQR: recibes un número de radicado y una respuesta de fondo.</p>
      </div>
      <h2 class="pqr-h2 pqr-h2-2">¿Cómo funciona la PQR?</h2>
      <ol class="pqr-steps">
        <li><b>Radicas</b> tu caso con este formulario. Si tienes fotos o soportes, adjúntalos.</li>
        <li><b>Recibes</b> un correo con tu número de radicado, la copia de tu solicitud y la fecha límite de respuesta.</li>
        <li><b>Te respondemos</b> de fondo en máximo <b>15 días hábiles</b>, por correo o WhatsApp, como prefieras.</li>
      </ol>
      <p class="pqr-small">Si no estás conforme con nuestra respuesta, puedes acudir a la <a class="underline" href="https://www.sic.gov.co" target="_blank" rel="noopener">Superintendencia de Industria y Comercio</a>.</p>
    </aside>
    <form class="pqr-form" id="pqr" novalidate autocomplete="on">
      <div class="pqr-row">
        <label class="pqr-f"><span>Nombre completo *</span><input name="nombre" required maxlength="120" autocomplete="name"></label>
        <label class="pqr-f"><span>Correo electrónico *</span><input name="email" type="email" required maxlength="160" autocomplete="email"></label>
      </div>
      <div class="pqr-row">
        <label class="pqr-f"><span>Tipo de documento</span>
          <select name="doc_tipo">
            <option value="">Elige una opción</option>
            <option>Cédula de ciudadanía</option><option>Cédula de extranjería</option><option>Pasaporte</option><option>NIT</option><option>Otro</option>
          </select></label>
        <label class="pqr-f"><span>Número de documento</span><input name="doc_num" maxlength="30" inputmode="text" autocomplete="off"></label>
      </div>
      <div class="pqr-row">
        <label class="pqr-f"><span>Teléfono / WhatsApp</span><input name="telefono" type="tel" maxlength="30" autocomplete="tel"></label>
        <label class="pqr-f"><span>¿Por dónde prefieres la respuesta? *</span>
          <select name="canal" required>
            <option>Correo</option><option>WhatsApp</option>
          </select></label>
      </div>
      <div class="pqr-row">
        <label class="pqr-f"><span>Tipo de solicitud *</span>
          <select name="tipo" required>
            <option value="">Elige una opción</option>
            <option>Petición</option><option>Queja</option><option>Reclamo</option><option>Sugerencia</option><option>Felicitación</option>
          </select></label>
        <label class="pqr-f"><span>Área *</span>
          <select name="area" required>
            <option value="">Elige una opción</option>
            <option>Hospedaje / habitación</option><option>Recepción y reservas</option><option>Restaurante Vértigo / Sky Bar</option><option>Spa / piscina</option><option>Eventos y salones</option><option>Otro</option>
          </select></label>
      </div>
      <div class="pqr-row">
        <div class="pqr-f pqr-date"><span id="pqr-fecha-l">Fecha de tu visita</span>
          <button type="button" class="pqr-dt" id="pqr-dt" aria-haspopup="dialog" aria-expanded="false" aria-labelledby="pqr-fecha-l pqr-dt-v"><span id="pqr-dt-v" class="is-empty">Elige la fecha</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M4 6h16v14H4V6Zm0 4h16M8 3v4M16 3v4"></path></svg></button>
          <input type="hidden" name="fecha" id="pqr-fecha">
          <div class="dp pqr-dp" id="pqr-dp" role="dialog" aria-label="Elige la fecha de tu visita" hidden>
            <div class="dp-top"><p class="dp-step">Fecha de tu visita</p><button type="button" class="dp-x" data-pq-close aria-label="Cerrar">×</button></div>
            <div class="pqr-dp-nav"><button type="button" data-pq-prev aria-label="Mes anterior">‹</button><p class="dp-title" id="pqr-dp-t"></p><button type="button" data-pq-next aria-label="Mes siguiente">›</button></div>
            <div class="dp-dows" aria-hidden="true"><span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span><span>D</span></div>
            <div class="dp-grid" id="pqr-dp-g"></div>
            <div class="dp-foot"><button type="button" class="pqr-dp-clear" data-pq-clear>Borrar fecha</button><button type="button" class="dp-ok" data-pq-close>Listo</button></div>
          </div>
        </div>
        <label class="pqr-f"><span>Número de reserva (si lo tienes)</span><input name="reserva" maxlength="60"></label>
      </div>
      <label class="pqr-f"><span>Describe tu caso *</span><textarea name="mensaje" rows="6" required minlength="15" maxlength="4000" placeholder="Cuéntanos qué pasó, cuándo y dónde."></textarea></label>
      <label class="pqr-f"><span>¿Qué solución esperas?</span><textarea name="solucion" rows="3" maxlength="1500" placeholder="Por ejemplo: una explicación, un cambio, un reembolso parcial…"></textarea></label>
      <div class="pqr-f">
        <span>Fotos o soportes (opcional)</span>
        <label class="pqr-drop" for="pqr-files">
          <input id="pqr-files" type="file" multiple accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif,application/pdf,.pdf">
          <b>Adjuntar archivos</b><small>Fotos (JPG, PNG, WEBP, HEIC) o PDF · hasta 5 archivos de 8 MB cada uno. Las fotos se reducen automáticamente.</small>
        </label>
        <ul class="pqr-files" id="pqr-list"></ul>
      </div>
      <label class="pqr-hp" aria-hidden="true">No llenar<input name="website" tabindex="-1" autocomplete="off"></label>
      <input type="hidden" name="origen">
      <label class="pqr-ok"><input type="checkbox" name="acepto" required> <span>Autorizo el tratamiento de mis datos personales para gestionar esta solicitud, según la <a href="/legal/politica-de-privacidad/" class="underline" target="_blank">política de privacidad</a> (Ley 1581 de 2012). Si incluyo información sensible, como datos de salud, autorizo su uso solo para atender este caso.</span></label>
      <button type="submit" class="btn btn-primary pqr-btn">Radicar mi PQR</button>
      <p class="pqr-msg" id="pqr-msg" aria-live="polite"></p>
    </form>
  </div>
</section>
<style>
.pqr-grid{display:grid;gap:2.5rem}
@media(min-width:1024px){.pqr-grid{grid-template-columns:1fr 1.6fr}}
.pqr-h2{font-size:clamp(26px,3vw,36px);line-height:1.1;color:#441d70}
.pqr-steps{margin-top:1.25rem;display:grid;gap:.75rem;padding-left:1.2rem;list-style:decimal}
.pqr-first{padding:1.5rem;background:#efe1c3;border-top:3px solid #441d70}
.pqr-first-k{font-size:11px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:#5e1c5e}
.pqr-first .pqr-h2{margin-top:.4rem}
.pqr-first-p{margin-top:.75rem;line-height:1.6}
.pqr-wa{margin-top:1rem;display:inline-flex}
.pqr-first-s{margin-top:1rem;font-size:.85rem;line-height:1.5;color:#3b5c75}
.pqr-h2-2{margin-top:2.25rem}
.pqr-small{margin-top:1rem;font-size:.85rem;color:#3b5c75}
.pqr-form{display:grid;gap:1rem}
.pqr-row{display:grid;gap:1rem}
@media(min-width:640px){.pqr-row{grid-template-columns:1fr 1fr}}
.pqr-f{display:grid;gap:.35rem;font-size:.85rem;font-weight:600;color:#3b5c75}
.pqr-f input,.pqr-f select,.pqr-f textarea{width:100%;border:1px solid #c9ccd3;background:#fff;padding:.75rem .85rem;font:inherit;font-weight:400;color:#1f1f1f;border-radius:0}
.pqr-f input:focus,.pqr-f select:focus,.pqr-f textarea:focus{outline:2px solid #441d70;outline-offset:0}
.pqr-drop{display:grid;gap:.2rem;border:1px dashed #9aa3b0;background:#fff;padding:1rem;cursor:pointer;color:#441d70}
.pqr-drop:focus-within{outline:2px solid #441d70}
.pqr-drop input{position:absolute;width:1px;height:1px;opacity:0}
.pqr-drop small{font-weight:400;color:#3b5c75}
.pqr-files{display:grid;gap:.35rem;font-weight:400;color:#1f1f1f}
.pqr-files li{display:flex;justify-content:space-between;gap:.75rem;padding:.45rem .6rem;background:#f5f7f8}
.pqr-files button{color:#b00020;text-decoration:underline;font-size:.8rem}
.pqr-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.pqr-ok{display:flex;gap:.6rem;align-items:flex-start;font-size:.85rem}
.pqr-ok input{margin-top:.2rem}
.pqr-btn{justify-self:start}
.pqr-btn[disabled]{opacity:.6;cursor:wait}
.pqr-msg{font-size:.95rem;min-height:1.4em}
.pqr-msg.ok{padding:1rem;background:#efe1c3;color:#441d70}
.pqr-msg.err{color:#b00020}
/* Calendario de la fecha de visita: mismas clases dp-* del selector de reservas del sitio */
.pqr-date{position:relative}
.pqr-dt{display:flex;align-items:center;justify-content:space-between;gap:.5rem;width:100%;border:1px solid #c9ccd3;background:#fff;padding:.75rem .85rem;font:inherit;font-weight:400;color:#1f1f1f;text-align:left;cursor:pointer}
.pqr-dt svg{color:#441d70;flex:none}
.pqr-dt .is-empty{color:#8a8f98}
.pqr-dt:focus-visible,.pqr-dt[aria-expanded=true]{outline:2px solid #441d70;outline-offset:0}
.pqr-dp{position:absolute;top:calc(100% + 6px);left:0;width:360px;z-index:1000;font-weight:400;font-size:14px}
.pqr-dp[hidden]{display:none}
.pqr-dp-nav{display:flex;align-items:center;justify-content:space-between;gap:.5rem;margin-top:14px}
.pqr-dp-nav button{width:36px;height:36px;flex:none;display:inline-flex;align-items:center;justify-content:center;border:1px solid #e3d6bb;background:none;color:var(--color-amatista,#441d70);font-size:26px;line-height:1;cursor:pointer}
.pqr-dp-nav button:hover:not(:disabled){background:var(--color-amatista,#441d70);color:#fff;border-color:var(--color-amatista,#441d70)}
.pqr-dp-nav button:disabled{opacity:.3;cursor:default}
.pqr-dp .dp-title{flex:1}
.pqr-dp .dp-c{font-weight:400}
.pqr-dp .dp-c.dp-start{font-weight:600}
.pqr-dp-clear{background:none;border:0;padding:0;color:var(--color-azul,#3b5c75);text-decoration:underline;cursor:pointer;font:inherit;font-size:12.5px}
.pqr-dp.dp-sheet{position:fixed;width:100%;max-width:none}
</style>
<script>
(function(){
  var f=document.getElementById('pqr'),m=document.getElementById('pqr-msg'),inp=document.getElementById('pqr-files'),list=document.getElementById('pqr-list');
  var MAXN=5,MAXB=8*1024*1024,MAXT=20*1024*1024,files=[];
  var q=new URLSearchParams(location.search),o=[];
  ['utm_source','utm_medium','utm_campaign','utm_content','ref'].forEach(function(k){if(q.get(k))o.push(k+'='+q.get(k))});
  f.origen.value=(o.join('&')||'directo').slice(0,200);
  function kb(n){return n>1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB'}
  function okType(x){return /^(image\/(jpeg|png|webp|heic|heif)|application\/pdf)$/.test(x.type)||/\.(jpe?g|png|webp|heic|heif|pdf)$/i.test(x.name)}
  function err(t){m.className='pqr-msg err';m.textContent=t}
  function draw(){
    list.innerHTML='';
    files.forEach(function(x,i){
      var li=document.createElement('li'),s=document.createElement('span'),b=document.createElement('button');
      s.textContent=x.name+' · '+kb(x.size);b.type='button';b.textContent='Quitar';
      b.onclick=function(){files.splice(i,1);draw()};li.appendChild(s);li.appendChild(b);list.appendChild(li);
    });
  }
  // Reduce fotos JPG/PNG/WEBP a máx. 1920 px en JPEG; HEIC y PDF se envían tal cual.
  function shrink(x){
    return new Promise(function(res){
      if(!/^image\/(jpeg|png|webp)$/.test(x.type)||!window.createImageBitmap||x.size<400*1024)return res(x);
      createImageBitmap(x).then(function(bm){
        var r=Math.min(1,1920/Math.max(bm.width,bm.height)),c=document.createElement('canvas');
        c.width=Math.round(bm.width*r);c.height=Math.round(bm.height*r);
        var ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(bm,0,0,c.width,c.height);
        c.toBlob(function(b){
          if(!b||b.size>=x.size)return res(x);
          res(new File([b],x.name.replace(/\.[^.]+$/,'')+'.jpg',{type:'image/jpeg'}));
        },'image/jpeg',0.82);
      }).catch(function(){res(x)});
    });
  }
  inp.addEventListener('change',function(){
    m.className='pqr-msg';m.textContent='';
    var add=Array.prototype.slice.call(inp.files||[]);inp.value='';
    Promise.all(add.map(function(x){return okType(x)?shrink(x):Promise.resolve(null)})).then(function(out){
      var bad=add.filter(function(x,i){return !out[i]}).map(function(x){return x.name});
      out.forEach(function(x){
        if(!x)return;
        if(files.length>=MAXN){bad.push(x.name+' (máximo 5 archivos)');return}
        if(x.size>MAXB){bad.push(x.name+' (pesa más de 8 MB)');return}
        files.push(x);
      });
      draw();
      if(bad.length)err('No se adjuntó: '+bad.join(', ')+'. Usa fotos (JPG, PNG, WEBP, HEIC) o PDF.');
    });
  });
  f.addEventListener('submit',function(e){
    e.preventDefault();m.className='pqr-msg';m.textContent='';
    if(!f.checkValidity()){f.reportValidity();return}
    if(f.canal.value==='WhatsApp'&&!f.telefono.value.trim()){f.telefono.focus();return err('Para responderte por WhatsApp necesitamos tu número de teléfono.')}
    var tot=files.reduce(function(a,x){return a+x.size},0);
    if(tot>MAXT)return err('Entre todos, los adjuntos no pueden pasar de 20 MB. Quita alguno e inténtalo de nuevo.');
    var fd=new FormData(f);files.forEach(function(x){fd.append('adjuntos[]',x,x.name)});
    var b=f.querySelector('button[type=submit]');b.disabled=true;b.textContent=files.length?'Enviando archivos…':'Enviando…';
    fetch('/api/pqr.php',{method:'POST',body:fd}).then(function(r){return r.json().catch(function(){return{ok:false,error:r.status===413?'Los adjuntos pesan demasiado. Quita alguno e inténtalo de nuevo.':''}})}).then(function(j){
      if(j&&j.ok){
        f.reset();files=[];draw();m.className='pqr-msg ok';
        m.innerHTML='¡Gracias! Tu PQR quedó radicada con el número <b>'+j.radicado+'</b>. Te enviamos una copia a tu correo y te responderemos a más tardar el <b>'+(j.vence||'')+'</b>.';
        try{window.dataLayer&&dataLayer.push({event:'pqr_enviada',pqr_tipo:j.tipo||''})}catch(_){}
      }else{
        err((j&&j.error)||'No pudimos enviar tu PQR. Inténtalo de nuevo o escríbenos al WhatsApp +57 300 474 7694.');
      }
    }).catch(function(){err('Sin conexión. Inténtalo de nuevo o escríbenos al WhatsApp +57 300 474 7694.')})
    .finally(function(){b.disabled=false;b.textContent='Radicar mi PQR'});
  });
})();
// Calendario de "Fecha de tu visita" con el estilo del selector de reservas (solo fechas pasadas, hasta 2 años atrás).
(function(){
  var f=document.getElementById('pqr'),btn=document.getElementById('pqr-dt'),val=document.getElementById('pqr-dt-v'),hid=document.getElementById('pqr-fecha'),dp=document.getElementById('pqr-dp'),g=document.getElementById('pqr-dp-g'),t=document.getElementById('pqr-dp-t'),prev=dp.querySelector('[data-pq-prev]'),next=dp.querySelector('[data-pq-next]');
  var MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],DL=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'],DC=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
  var today=new Date();today.setHours(0,0,0,0);
  var min=new Date(today.getFullYear()-2,today.getMonth(),1),sel=null,view=new Date(today.getFullYear(),today.getMonth(),1);
  function p2(n){return ('0'+n).slice(-2)}
  function ymd(d){return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())}
  function draw(){
    t.textContent=MES[view.getMonth()].charAt(0).toUpperCase()+MES[view.getMonth()].slice(1)+' de '+view.getFullYear();
    prev.disabled=view<=min;next.disabled=view.getFullYear()===today.getFullYear()&&view.getMonth()===today.getMonth();
    g.innerHTML='';
    var off=(view.getDay()+6)%7,n=new Date(view.getFullYear(),view.getMonth()+1,0).getDate();
    for(var i=0;i<off;i++)g.appendChild(document.createElement('span'));
    for(var d=1;d<=n;d++){
      var dt=new Date(view.getFullYear(),view.getMonth(),d),b=document.createElement('button'),on=sel&&+dt===+sel;
      b.type='button';b.className='dp-c'+(+dt===+today?' dp-today':'')+(on?' dp-start':'');b.textContent=d;b.setAttribute('data-d',ymd(dt));
      b.setAttribute('aria-label',DL[dt.getDay()]+', '+d+' de '+MES[dt.getMonth()]+' de '+dt.getFullYear());b.setAttribute('aria-pressed',on?'true':'false');
      if(dt>today)b.disabled=true;
      g.appendChild(b);
    }
  }
  function set(d){
    sel=d;
    if(d){hid.value=ymd(d);val.textContent=DC[d.getDay()]+', '+d.getDate()+' de '+MES[d.getMonth()].slice(0,3)+' de '+d.getFullYear();val.className=''}
    else{hid.value='';val.textContent='Elige la fecha';val.className='is-empty'}
  }
  function focusDay(){var x=g.querySelector('.dp-start')||g.querySelector('.dp-today')||g.querySelector('.dp-c:not(:disabled)');x&&x.focus()}
  function open(){dp.classList.toggle('dp-sheet',window.innerWidth<640);view=sel?new Date(sel.getFullYear(),sel.getMonth(),1):new Date(today.getFullYear(),today.getMonth(),1);draw();dp.hidden=false;btn.setAttribute('aria-expanded','true');focusDay()}
  function close(back){if(dp.hidden)return;dp.hidden=true;btn.setAttribute('aria-expanded','false');if(back)btn.focus()}
  function move(m){view=new Date(view.getFullYear(),view.getMonth()+m,1);draw()}
  btn.addEventListener('click',function(){dp.hidden?open():close(false)});
  prev.addEventListener('click',function(){if(!prev.disabled)move(-1)});
  next.addEventListener('click',function(){if(!next.disabled)move(1)});
  dp.querySelectorAll('[data-pq-close]').forEach(function(x){x.addEventListener('click',function(){close(true)})});
  dp.querySelector('[data-pq-clear]').addEventListener('click',function(){set(null);draw()});
  g.addEventListener('click',function(e){var b=e.target.closest('.dp-c');if(!b||b.disabled)return;var p=b.getAttribute('data-d').split('-');set(new Date(+p[0],p[1]-1,+p[2]));draw();close(true)});
  g.addEventListener('keydown',function(e){
    var k={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];if(!k)return;e.preventDefault();
    var cur=document.activeElement&&document.activeElement.getAttribute('data-d');if(!cur)return;var p=cur.split('-'),d=new Date(+p[0],p[1]-1,+p[2]+k);
    if(d>today||d<min)return;if(d.getMonth()!==view.getMonth()||d.getFullYear()!==view.getFullYear()){view=new Date(d.getFullYear(),d.getMonth(),1);draw()}
    var x=g.querySelector('[data-d="'+ymd(d)+'"]');x&&x.focus();
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close(true)});
  document.addEventListener('mousedown',function(e){if(!dp.hidden&&!dp.contains(e.target)&&!btn.contains(e.target))close(false)});
  f.addEventListener('reset',function(){setTimeout(function(){set(null)},0)});
})();
</script>
</main>
HTML;
if ($shell === false || ($a = strpos($shell, '<main')) === false || ($b = strpos($shell, '</main>')) === false) {
  echo '<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>PQR · Hotel Roseliere</title></head><body style="font-family:sans-serif;max-width:900px;margin:auto;padding:1rem">' . $main . '</body></html>';
  exit;
}
$html = substr($shell, 0, $a) . $main . substr($shell, $b + 7);
$title = 'PQR · Peticiones, quejas y reclamos · Hotel Roseliere';
$desc  = 'Radica una petición, queja, reclamo, sugerencia o felicitación para Hotel Roseliere. Recibes un número de radicado y te respondemos en máximo 15 días hábiles.';
$html = preg_replace('#<title>.*?</title>#s', '<title>' . $title . '</title>', $html, 1);
$html = preg_replace('#(<meta (?:name="description"|property="og:description") content=")[^"]*"#', '${1}' . $desc . '"', $html);
$html = preg_replace('#(<meta property="og:title" content=")[^"]*"#', '${1}' . $title . '"', $html);
$html = str_replace('https://hotelroseliere.com/contacto/', 'https://hotelroseliere.com/pqr/', $html);
$html = preg_replace('#<link rel="alternate" hreflang="[^"]*" href="[^"]*">#', '', $html);
$html = str_replace('data-page-type="contact"', 'data-page-type="pqr"', $html);
echo $html;

