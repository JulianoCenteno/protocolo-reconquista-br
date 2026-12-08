/* Funnel analytics: records each step of the quiz/VSL/checkout in Supabase to feed /admin/.
   Counts unique people (an id kept on the device). Never sends answers that identify anyone.
   Use: funil('step','intro') · funil('answer','tiempo','Menos de uma semana') · funil('vsl','VSLProgress50') · funil('checkout','oferta')
   Anyone who has opened /admin/ on this device is not counted (so tests don't skew the data). */
(function () {
  var API = 'https://ugspxkamxdvqgmnjbmdb.supabase.co/rest/v1/funil_eventos';
  var KEY = 'sb_publishable_uXHklW9jalciqmZQBLfUdQ_2uNETJ7g'; // public key: can only INSERT into this table
  var FUNIL = 'reconquista_br';
  var UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var sid = ls('prq_sid');
  if (!sid) { sid = Date.now().toString(36) + Math.random().toString(36).slice(2, 8); ls('prq_sid', sid); }

  // UTMs: from the link when present; otherwise the last ones saved (back, upsell and downsell inherit them)
  var q = new URLSearchParams(location.search), utm = {}, has = UTM.some(function (k) { return q.get(k); });
  var saved = {}; try { saved = JSON.parse(ls('prq_utm') || '{}'); } catch (e) {}
  UTM.forEach(function (k) { var v = has ? q.get(k) : saved[k]; if (v) utm[k] = String(v).slice(0, 200); });
  if (has) ls('prq_utm', JSON.stringify(utm));

  var ua = navigator.userAgent || '';
  // robots (Meta checking the ad link, previews, headless browsers) are recorded as 'robo' and left out of the admin
  var robo = navigator.webdriver || /HeadlessChrome|facebookexternalhit|Facebot|meta-externalagent|bot|crawler|spider|Lighthouse|PageSpeed|preview/i.test(ua)
    // Meta's link checker opens the URL with the UTMs encoded twice (utm_content arrives as "%5BADS+06%5D…") and never clicks anything
    || /%5B|%5D|%7C/i.test(utm.utm_content || '');
  var device = robo ? 'robo' : (/Mobi|Android|iPhone|iPad/i.test(ua) ? 'celular' : 'computador');
  // browser the visit came in from (to compare the Instagram x Facebook x normal browser)
  var nav = /Instagram/i.test(ua) ? 'instagram' : /FBAN|FBAV|FB_IAB/i.test(ua) ? 'facebook' : /CriOS|Chrome/i.test(ua) ? 'chrome' : /Safari/i.test(ua) ? 'safari' : 'outro';
  var sent = {};

  window.funil = function (ev, etapa, valor) {
    try {
      if (ls('prq_admin') === '1') return;
      var key = ev + '|' + etapa + '|' + (valor || '');
      if (sent[key]) return; sent[key] = 1;
      var row = { funil: FUNIL, sid: sid, ev: ev, etapa: String(etapa || '').slice(0, 60), device: device };
      if (ev === 'step' && etapa === 'intro' && !valor) valor = nav;
      if (valor) row.valor = String(valor).replace(/<[^>]+>/g, '').slice(0, 200);
      for (var k in utm) row[k] = utm[k];
      fetch(API, {
        method: 'POST', keepalive: true,
        headers: { apikey: KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify(row)
      }).catch(function () {});
    } catch (e) {}
  };
})();
