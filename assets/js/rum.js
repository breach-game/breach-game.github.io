// Visit counting with Marco's self-hosted OpenObserve RUM (rum.mornati.net).
// The SDK (openobserve-rum-slim, Apache-2.0) is served from this site, not from a third party. Its session id is kept in
// localStorage, not in a cookie. No session replay, no click capture: the only action sent is a click on a Play link
// (data-rum-action), with where it was on the page. Nothing is sent to crawlers' runs, nor when the browser asks for
// Do Not Track or Global Privacy Control. The token below can only write RUM events; it is public by design.
(function () {
  var rum = window.O2_RUM;
  var ua = navigator.userAgent || '';
  if (!rum || navigator.webdriver || navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true) return;
  if (/bot|crawl|spider|slurp|meta-(webindexer|externalagent)|facebookexternalhit|bytespider|headlesschrome|lighthouse|pagespeed|preview/i.test(ua)) return;
  var strip = function (u) { return typeof u === 'string' ? u.split(/[?#]/)[0] : u; };
  rum.init({
    clientToken: 'rum71ad12398b8137d15cf46e32679b963ca36de37d35b4d0e7',
    applicationId: 'breach-site',
    site: 'rum.mornati.net',
    organizationIdentifier: 'default',
    service: 'breach-site',
    env: 'production',
    sessionSampleRate: 100,
    sessionReplaySampleRate: 0,
    telemetrySampleRate: 0,
    sessionPersistence: 'local-storage',
    trackUserInteractions: false,
    trackResources: true,
    trackLongTasks: true,
    defaultPrivacyLevel: 'mask',
    beforeSend: function (event) {
      if (event.view) { event.view.url = strip(event.view.url); event.view.referrer = strip(event.view.referrer); }
      return true;
    },
  });
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('[data-rum-action]');
    if (a) rum.addAction(a.getAttribute('data-rum-action'), { from: a.getAttribute('data-rum-from') || '' });
  }, true);
})();
