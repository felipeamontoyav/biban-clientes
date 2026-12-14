"""Genera gtm-roseliere-v2-embudo-meta.json: importación ADITIVA (Combinar) para GTM-58786PTM.

Funciona en el sitio actual (WordPress) y en el sitio nuevo (Astro), sin tocar las etiquetas publicadas:
- Las etiquetas existentes "GA - 4", "GA - WhatsApp" y "Telefono" siguen como están (alimentan las conversiones
  de Google Ads importadas desde GA4: "GA - WhatsApp" y "GA - Telefono").
- Nuevo: eventos del embudo del sitio nuevo a GA4 (search, view_item_list, view_item, select_item, add_to_cart,
  generate_lead), píxel de Meta 690939433535824 (PageView, Search, ViewContent, AddToCart, Lead, Contact con valor)
  y un script que pasa gclid/gbraid/wbraid/fbclid/UTM a los enlaces del motor (direct-book.com) en los dos sitios.
El motor SiteMinder envía por su cuenta a GA4 (G-WZMTZFB1X0), Google Ads y Meta (mismo píxel) los pasos dentro del motor.

Uso: python3 build_gtm_v2.py  →  importar en GTM: Administrar > Importar contenedor > espacio NUEVO > Combinar > Cambiar nombre de conflictos.
"""
import json, datetime

A, C = "0", "0"
PIXEL = "690939433535824"
GA4 = "G-WZMTZFB1X0"
CONTACT_VALUE = 50000
ALL_PAGES = "2147479553"
CONSENT_ADS = {"consentStatus": "NEEDED", "consentType": {"type": "LIST", "list": [{"type": "TEMPLATE", "value": "ad_storage"}]}}

def p(key, value, t="TEMPLATE"):
    return {"type": t, "key": key, "value": value}

def html_tag(tid, name, code, triggers, consent=True, notes=""):
    t = {"accountId": A, "containerId": C, "tagId": str(tid), "name": name, "type": "html",
         "parameter": [p("html", code), p("supportDocumentWrite", "false", "BOOLEAN")],
         "firingTriggerId": triggers, "tagFiringOption": "ONCE_PER_EVENT", "monitoringMetadata": {"type": "MAP"}}
    if consent: t["consentSettings"] = CONSENT_ADS
    if notes: t["notes"] = notes
    return t

def ce_trigger(tid, name, regex):
    return {"accountId": A, "containerId": C, "triggerId": str(tid), "name": name, "type": "CUSTOM_EVENT",
            "customEventFilter": [{"type": "MATCH_REGEX", "parameter": [p("arg0", "{{_event}}"), p("arg1", regex)]}]}

def link_trigger(tid, name, regex):
    return {"accountId": A, "containerId": C, "triggerId": str(tid), "name": name, "type": "LINK_CLICK",
            "filter": [{"type": "MATCH_REGEX", "parameter": [p("arg0", "{{Click URL}}"), p("arg1", regex)]}],
            "waitForTags": {"type": "BOOLEAN", "value": "false"}, "checkValidation": {"type": "BOOLEAN", "value": "false"},
            "waitForTagsTimeout": {"type": "TEMPLATE", "value": "2000"}, "uniqueTriggerId": {"type": "TEMPLATE"}}

def dlv(vid, name, key):
    return {"accountId": A, "containerId": C, "variableId": str(vid), "name": name, "type": "v",
            "parameter": [p("dataLayerVersion", "2", "INTEGER"), p("setDefaultValue", "false", "BOOLEAN"), p("name", key)]}

def const(vid, name, value):
    return {"accountId": A, "containerId": C, "variableId": str(vid), "name": name, "type": "c", "parameter": [p("value", value)]}

variables = [
    const(901, "CONST v2 - GA4 Measurement ID", GA4),
    const(902, "CONST v2 - Meta Pixel ID", PIXEL),
    dlv(903, "DLV v2 - ecommerce.value", "ecommerce.value"),
    dlv(904, "DLV v2 - stay.check_in", "stay.check_in"),
    dlv(905, "DLV v2 - stay.nights", "stay.nights"),
    dlv(906, "DLV v2 - page_type", "page_type"),
    dlv(907, "DLV v2 - lead_type", "lead_type"),
]

triggers = [
    ce_trigger(801, "CE v2 - Embudo sitio nuevo (GA4)", r"^(search|view_item_list|view_item|select_item|add_to_cart|generate_lead)$"),
    ce_trigger(802, "CE v2 - search", r"^search$"),
    ce_trigger(803, "CE v2 - view_item", r"^view_item$"),
    ce_trigger(804, "CE v2 - add_to_cart", r"^add_to_cart$"),
    ce_trigger(805, "CE v2 - generate_lead", r"^generate_lead$"),
    link_trigger(806, "Clic v2 - WhatsApp (ambos sitios)", r"wa\.me|api\.whatsapp\.com|web\.whatsapp\.com"),
    link_trigger(807, "Clic v2 - Teléfono (ambos sitios)", r"^tel:"),
    ce_trigger(808, "CE v2 - consent_update (sitio nuevo)", r"^consent_update$"),
]

FBQ = "<script>if(window.fbq){fbq('track',%s);}</script>"
ATTR = r"""<script>
/* Pasa gclid, gbraid, wbraid, fbclid y UTM a los enlaces del motor SiteMinder (direct-book.com).
   Corrige la atribución: hoy el 88 % de las reservas llega a GA4 como hotelroseliere.com / referral.
   Funciona en WordPress y en el sitio nuevo; no pisa parámetros que el enlace ya tenga. */
(function(){
  var KEYS=['gclid','gbraid','wbraid','fbclid','utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
  var SK='rh_gtm_attrib', DAYS=90, now=Date.now();
  try{
    var q=new URLSearchParams(location.search), found={}, has=false;
    KEYS.forEach(function(k){var v=q.get(k); if(v){found[k]=v; has=true;}});
    if(has){found.ts=now; localStorage.setItem(SK, JSON.stringify(found));}
  }catch(e){}
  function attrib(){
    try{var a=JSON.parse(localStorage.getItem(SK)||'null'); if(a && now-a.ts<DAYS*864e5) return a;}catch(e){}
    return null;
  }
  function decorate(el){
    var a=attrib(); if(!a||!el.href||el.href.indexOf('direct-book.com')<0) return;
    try{var u=new URL(el.href); KEYS.forEach(function(k){ if(a[k] && !u.searchParams.get(k)) u.searchParams.set(k,a[k]); }); el.href=u.toString();}catch(e){}
  }
  document.addEventListener('mousedown', function(e){var el=e.target.closest&&e.target.closest('a[href*="direct-book.com"]'); if(el) decorate(el);}, true);
  document.addEventListener('touchstart', function(e){var el=e.target.closest&&e.target.closest('a[href*="direct-book.com"]'); if(el) decorate(el);}, {capture:true, passive:true});
  document.addEventListener('keydown', function(e){ if(e.key==='Enter'){var el=document.activeElement; if(el&&el.matches&&el.matches('a[href*="direct-book.com"]')) decorate(el);} }, true);
})();
</script>"""

PIXEL_BASE = """<script>
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','{{CONST v2 - Meta Pixel ID}}');
fbq('track','PageView');
</script>"""

ga4_funnel = {"accountId": A, "containerId": C, "tagId": "701", "name": "GA4 v2 - Embudo del sitio nuevo", "type": "gaawe",
    "parameter": [p("eventName", "{{Event}}"), p("measurementIdOverride", "{{CONST v2 - GA4 Measurement ID}}"),
                  p("sendEcommerceData", "true", "BOOLEAN"), p("getEcommerceDataFrom", "dataLayer"),
                  {"type": "LIST", "key": "eventSettingsTable", "list": [
                      {"type": "MAP", "map": [p("parameter", "check_in"), p("parameterValue", "{{DLV v2 - stay.check_in}}")]},
                      {"type": "MAP", "map": [p("parameter", "nights"), p("parameterValue", "{{DLV v2 - stay.nights}}")]},
                      {"type": "MAP", "map": [p("parameter", "page_type"), p("parameterValue", "{{DLV v2 - page_type}}")]},
                      {"type": "MAP", "map": [p("parameter", "lead_type"), p("parameterValue", "{{DLV v2 - lead_type}}")]}]}],
    "firingTriggerId": ["801"], "tagFiringOption": "ONCE_PER_EVENT", "monitoringMetadata": {"type": "MAP"},
    "notes": "Solo dispara con los eventos del sitio nuevo. Los pasos del motor (begin_checkout, add_shipping_info, purchase) los envía SiteMinder."}

tags = [
    html_tag(702, "Atribución v2 - gclid y UTM hacia el motor", ATTR, [ALL_PAGES], consent=False,
             notes="Solo decora enlaces a direct-book.com con los parámetros de campaña del aterrizaje (90 días). No guarda datos personales."),
    dict(html_tag(703, "Meta v2 - Píxel base (PageView)", PIXEL_BASE, [ALL_PAGES, "808"],
             notes="Dispara al cargar y, en el sitio nuevo, cuando el visitante acepta cookies (consent_update). Una vez por página."),
         tagFiringOption="ONCE_PER_LOAD"),
    html_tag(704, "Meta v2 - Search", FBQ % "'Search'", ["802"]),
    html_tag(705, "Meta v2 - ViewContent", FBQ % "'ViewContent',{content_type:'hotel'}", ["803"]),
    html_tag(706, "Meta v2 - AddToCart (eligió habitación)", FBQ % "'AddToCart',{value:{{DLV v2 - ecommerce.value}}||0,currency:'COP',content_type:'hotel'}", ["804"]),
    html_tag(707, "Meta v2 - Lead (formulario de eventos)", FBQ % "'Lead',{content_name:'{{DLV v2 - lead_type}}'}", ["805"]),
    html_tag(708, "Meta v2 - Contact WhatsApp", FBQ % ("'Contact',{content_name:'whatsapp',value:%d,currency:'COP'}" % CONTACT_VALUE), ["806"]),
    html_tag(709, "Meta v2 - Contact Teléfono", FBQ % ("'Contact',{content_name:'telefono',value:%d,currency:'COP'}" % CONTACT_VALUE), ["807"]),
]

out = {"exportFormatVersion": 2, "exportTime": datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
       "containerVersion": {"path": f"accounts/{A}/containers/{C}/versions/0", "accountId": A, "containerId": C, "containerVersionId": "0",
           "container": {"path": f"accounts/{A}/containers/{C}", "accountId": A, "containerId": C, "name": "hotelroseliere.com", "publicId": "GTM-58786PTM", "usageContext": ["WEB"]},
           "tag": [ga4_funnel] + tags, "trigger": triggers, "variable": variables,
           "builtInVariable": [{"accountId": A, "containerId": C, "type": t, "name": n} for t, n in [("EVENT", "Event"), ("CLICK_URL", "Click URL"), ("PAGE_URL", "Page URL")]],
           "fingerprint": "0"}}
json.dump(out, open("gtm-roseliere-v2-embudo-meta.json", "w"), ensure_ascii=False, indent=2)
print("ok", len(out["containerVersion"]["tag"]), "etiquetas,", len(triggers), "activadores,", len(variables), "variables")
