"""Genera el contenedor GTM importable para Hotel Roseliere (formato de exportación v2)."""
import json, sys

GA4 = "G-WZMTZFB1X0"
ALL_PAGES = "2147479553"
CONSENT_INIT = "2147479572"

def T(k, v): return {"type": "TEMPLATE", "key": k, "value": v}
def B(k, v): return {"type": "BOOLEAN", "key": k, "value": "true" if v else "false"}
def row(k, v): return {"type": "MAP", "map": [T("parameter", k), T("parameterValue", v)]}
def consent(*types):
    return {"consentStatus": "NEEDED",
            "consentType": {"type": "LIST", "list": [{"type": "TEMPLATE", "value": t} for t in types]}}

variables, triggers, tags = [], [], []
vid = [100]; tid = [200]; gid = [300]

def var_const(name, value):
    vid[0] += 1
    variables.append({"accountId": "0", "containerId": "0", "variableId": str(vid[0]), "name": name, "type": "c",
                      "parameter": [T("value", value)]})
    return "{{" + name + "}}"

def var_dlv(name, key):
    vid[0] += 1
    variables.append({"accountId": "0", "containerId": "0", "variableId": str(vid[0]), "name": name, "type": "v",
                      "parameter": [{"type": "INTEGER", "key": "dataLayerVersion", "value": "2"},
                                    B("setDefaultValue", False), T("name", key)]})
    return "{{" + name + "}}"

def trig_ce(event, extra_filter=None):
    tid[0] += 1
    t = {"accountId": "0", "containerId": "0", "triggerId": str(tid[0]), "name": f"CE - {event}",
         "type": "CUSTOM_EVENT",
         "customEventFilter": [{"type": "EQUALS", "parameter": [T("arg0", "{{_event}}"), T("arg1", event)]}]}
    if extra_filter:
        t["name"] += f" ({extra_filter[1]})"
        t["filter"] = [{"type": "EQUALS", "parameter": [T("arg0", extra_filter[0]), T("arg1", extra_filter[1])]}]
    triggers.append(t)
    return str(tid[0])

def tag(name, ttype, params, trigger_ids, paused=False, consent_types=None, setup=None, notes=""):
    gid[0] += 1
    t = {"accountId": "0", "containerId": "0", "tagId": str(gid[0]), "name": name, "type": ttype,
         "parameter": params, "firingTriggerId": trigger_ids, "tagFiringOption": "ONCE_PER_EVENT",
         "monitoringMetadata": {"type": "MAP"}}
    if paused: t["paused"] = True
    if notes: t["notes"] = notes
    if consent_types: t["consentSettings"] = consent(*consent_types)
    if setup: t["setupTag"] = [{"tagName": setup, "stopOnSetupFailure": True}]
    tags.append(t)

# ---------- Variables ----------
V_GA4 = var_const("CONST - GA4 Measurement ID", GA4)
V_AW = var_const("CONST - Google Ads ID", "11041549252")
V_AW_CHECKOUT = var_const("CONST - Ads label begin_checkout", "PEGAR_LABEL")
V_AW_WA = var_const("CONST - Ads label WhatsApp", "PEGAR_LABEL")
V_AW_LEAD = var_const("CONST - Ads label Lead eventos", "PEGAR_LABEL")
V_META = var_const("CONST - Meta Pixel ID", "PEGAR_PIXEL_ID")
V_CLARITY = var_const("CONST - Clarity Project ID", "PEGAR_CLARITY_ID")
V_EID = var_dlv("DLV - event_id", "event_id")
V_VALUE = var_dlv("DLV - ecommerce.value", "ecommerce.value")
V_CUR = var_dlv("DLV - ecommerce.currency", "ecommerce.currency")
V_ITEMS = var_dlv("DLV - ecommerce.items", "ecommerce.items")
V_CIN = var_dlv("DLV - stay.check_in", "stay.check_in")
V_COUT = var_dlv("DLV - stay.check_out", "stay.check_out")
V_NIGHTS = var_dlv("DLV - stay.nights", "stay.nights")
V_ADULTS = var_dlv("DLV - stay.adults", "stay.adults")
V_LEAD = var_dlv("DLV - stay.lead_time_days", "stay.lead_time_days")
V_METHOD = var_dlv("DLV - method", "method")
V_PTYPE = var_dlv("DLV - page_type", "page_type")
V_FORM = var_dlv("DLV - form", "form")
V_SLUG = var_dlv("DLV - slug", "slug")
V_CLUSTER = var_dlv("DLV - cluster", "cluster")
V_C_AN = var_dlv("DLV - consent_analytics", "consent_analytics")
V_C_AD = var_dlv("DLV - consent_ads", "consent_ads")

# ---------- Triggers ----------
TR = {e: trig_ce(e) for e in ["search", "view_item", "view_item_list", "begin_checkout", "contact",
                              "generate_lead", "content_engaged", "consent_update"]}
TR_WA = trig_ce("contact", ("{{DLV - method}}", "whatsapp"))

# ---------- Consent ----------
tag("00 - Consent Mode default", "html", [T("html",
    "<script>\nwindow.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}\n"
    "gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',"
    "analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});\n"
    "gtag('set','ads_data_redaction',true);\ngtag('set','url_passthrough',true);\n</script>"),
    B("supportDocumentWrite", False)], [CONSENT_INIT],
    notes="Consent Mode v2 por defecto (Ley 1581). El banner del sitio empuja consent_update.")
tag("00 - Consent Mode update", "html", [T("html",
    "<script>\nfunction gtag(){dataLayer.push(arguments);}\n"
    "var an='{{DLV - consent_analytics}}'==='granted'?'granted':'denied';\n"
    "var ad='{{DLV - consent_ads}}'==='granted'?'granted':'denied';\n"
    "gtag('consent','update',{analytics_storage:an,ad_storage:ad,ad_user_data:ad,ad_personalization:ad});\n</script>"),
    B("supportDocumentWrite", False)], [TR["consent_update"]])

# ---------- Google ----------
tag("GA4 - Google tag", "googtag", [T("tagId", V_GA4),
    {"type": "LIST", "key": "configSettingsTable", "list": [row("send_page_view", "true")]}], [ALL_PAGES])
tag("Ads - Conversion linker (cross-domain)", "gclidw", [
    B("enableCrossDomain", True), T("linkerDomains", "direct-book.com"), B("acceptIncoming", True),
    T("urlPosition", "query"), B("formDecoration", False), B("enableUrlPassthrough", True),
    B("enableCookieOverrides", False)], [ALL_PAGES])
tag("Ads - Remarketing", "sp", [T("conversionId", V_AW), T("customParamsFormat", "NONE"), B("rdp", False),
    B("enableDynamicRemarketing", False), B("enableOgtRmktParams", True), B("enableUserId", False)],
    [ALL_PAGES], paused=True, consent_types=["ad_storage"], notes="Activar al pegar el ID de Google Ads.")

stay_rows = [row("check_in", V_CIN), row("check_out", V_COUT), row("nights", V_NIGHTS),
             row("adults", V_ADULTS), row("lead_time_days", V_LEAD), row("page_type", V_PTYPE)]

def ga4_event(name, trig, rows=None, ecommerce=False):
    p = [T("eventName", name), T("measurementIdOverride", V_GA4)]
    if ecommerce:
        p += [B("sendEcommerceData", True), T("getEcommerceDataFrom", "dataLayer")]
    if rows:
        p.append({"type": "LIST", "key": "eventSettingsTable", "list": rows})
    tag(f"GA4 - {name}", "gaawe", p, [trig])

ga4_event("search", TR["search"], stay_rows)
ga4_event("view_item", TR["view_item"], [row("page_type", V_PTYPE)], ecommerce=True)
ga4_event("view_item_list", TR["view_item_list"], stay_rows, ecommerce=True)
ga4_event("begin_checkout", TR["begin_checkout"], stay_rows, ecommerce=True)
ga4_event("contact", TR["contact"], [row("method", V_METHOD), row("page_type", V_PTYPE)])
ga4_event("generate_lead", TR["generate_lead"], [row("form", V_FORM), row("page_type", V_PTYPE)])
ga4_event("content_engaged", TR["content_engaged"], [row("slug", V_SLUG), row("cluster", V_CLUSTER)])

def ads_conv(name, label, trig, value=None):
    p = [T("conversionId", V_AW), T("conversionLabel", label),
         T("currencyCode", "COP"), T("orderId", V_EID), B("rdp", False), B("enableNewCustomerReporting", False),
         B("enableProductReporting", False), B("enableShippingData", False)]
    if value: p.append(T("conversionValue", value))
    tag(f"Ads - Conv {name}", "awct", p, [trig], paused=True, consent_types=["ad_storage"],
        notes="Pegar el ID (solo números) y la etiqueta reales en las constantes y quitar la pausa.")

ads_conv("begin_checkout", V_AW_CHECKOUT, TR["begin_checkout"], V_VALUE)
ads_conv("WhatsApp", V_AW_WA, TR_WA)
ads_conv("Lead eventos", V_AW_LEAD, TR["generate_lead"])

# ---------- Meta ----------
tag("Meta - Pixel base", "html", [T("html",
    "<script>\n!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?"
    "n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;"
    "n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];"
    "s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');\n"
    "fbq('init','{{CONST - Meta Pixel ID}}');\nfbq('track','PageView');\n</script>"),
    B("supportDocumentWrite", False)], [ALL_PAGES], paused=True, consent_types=["ad_storage"],
    notes="Pegar el Pixel ID en la constante y quitar la pausa en todas las etiquetas Meta.")

def meta_event(fb_name, trig, value=False):
    payload = "{value:{{DLV - ecommerce.value}},currency:'COP'}" if value else "{}"
    tag(f"Meta - {fb_name}", "html", [T("html",
        f"<script>\nfbq('track','{fb_name}',{payload},{{eventID:'{{{{DLV - event_id}}}}'}});\n</script>"),
        B("supportDocumentWrite", False)], [trig], paused=True, consent_types=["ad_storage"],
        setup="Meta - Pixel base")

meta_event("ViewContent", TR["view_item"])
meta_event("Search", TR["search"])
meta_event("InitiateCheckout", TR["begin_checkout"], value=True)
meta_event("Contact", TR["contact"])
meta_event("Lead", TR["generate_lead"])

# ---------- Clarity ----------
tag("Clarity - base", "html", [T("html",
    "<script>\n(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};"
    "t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;y=l.getElementsByTagName(r)[0];"
    "y.parentNode.insertBefore(t,y);})(window,document,'clarity','script','{{CONST - Clarity Project ID}}');\n</script>"),
    B("supportDocumentWrite", False)], [ALL_PAGES], paused=True, consent_types=["analytics_storage"])

container = {
    "exportFormatVersion": 2,
    "exportTime": "2026-12-13 10:00:00",
    "containerVersion": {
        "path": "accounts/0/containers/0/versions/0", "accountId": "0", "containerId": "0",
        "containerVersionId": "0", "name": "Roseliere medición v1 (Biban)",
        "container": {"path": "accounts/0/containers/0", "accountId": "0", "containerId": "0",
                      "name": "hotelroseliere.com", "publicId": "GTM-58786PTM", "usageContext": ["WEB"]},
        "tag": tags, "trigger": triggers, "variable": variables,
        "builtInVariable": [{"accountId": "0", "containerId": "0", "type": t, "name": n} for t, n in
                            [("PAGE_URL", "Page URL"), ("PAGE_PATH", "Page Path"), ("REFERRER", "Referrer"),
                             ("EVENT", "Event"), ("CLICK_URL", "Click URL")]],
        "fingerprint": "0",
    },
}
out = sys.argv[1]
with open(out, "w", encoding="utf-8") as f:
    json.dump(container, f, ensure_ascii=False, indent=2)
print(f"tags={len(tags)} triggers={len(triggers)} variables={len(variables)} -> {out}")
