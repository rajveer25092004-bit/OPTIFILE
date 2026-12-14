/* OptiFile UtilityHub — Domain Shield & Runtime Config */
(function () {
  'use strict';

  var OFFICIAL_URL = 'https://optifile.online/';
  var protocol = window.location.protocol;
  var host = (window.location.hostname || '').toLowerCase();

  var isLocalFile = protocol === 'file:';
  var isAllowedHost =
    isLocalFile ||
    host === 'optifile.online' ||
    host === 'www.optifile.online' ||
    host === 'localhost' ||
    host === '127.0.0.1' ||
    (host.length > 11 && host.endsWith('.vercel.app'));

  function renderUnauthorizedScreen() {
    var html =
      '<div style="min-height:100vh;margin:0;padding:24px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;background:#0b1120;color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;text-align:center;">' +
        '<div style="max-width:460px;padding:32px 28px;border-radius:16px;background:#111827;border:1px solid rgba(148,163,184,0.22);box-shadow:0 20px 50px rgba(0,0,0,0.45);">' +
          '<div style="font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#38bdf8;margin-bottom:10px;">OptiFile Domain Protection</div>' +
          '<h1 style="margin:0 0 12px;font-size:22px;line-height:1.3;color:#ffffff;">Unauthorized Mirror Detected</h1>' +
          '<p style="margin:0 0 22px;font-size:14px;line-height:1.6;color:#cbd5e1;">This tool is licensed exclusively for the official OptiFile website. Please use the authentic client-side tools directly at optifile.online.</p>' +
          '<a href="' + OFFICIAL_URL + '" rel="noopener noreferrer" style="display:inline-block;padding:11px 22px;border-radius:10px;background:#2563eb;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;">Open Official OptiFile.online</a>' +
        '</div>' +
      '</div>';

    if (document.body) {
      document.body.style.margin = '0';
      document.body.innerHTML = html;
    } else {
      document.addEventListener('DOMContentLoaded', function () {
        if (document.body) {
          document.body.style.margin = '0';
          document.body.innerHTML = html;
        }
      });
    }
  }

  // 1. Strict domain lock
  if (!isAllowedHost) {
    renderUnauthorizedScreen();
    throw new Error('Protected by OptiFile.online');
  }

  // 2. Cross-origin iframe protection
  if (!isLocalFile && window.top !== window.self) {
    var sameOriginAllowed = false;
    try {
      var topHost = (window.top.location.hostname || '').toLowerCase();
      sameOriginAllowed =
        topHost === 'optifile.online' ||
        topHost === 'www.optifile.online' ||
        topHost === 'localhost' ||
        topHost === '127.0.0.1' ||
        (topHost.length > 11 && topHost.endsWith('.vercel.app'));
    } catch (e) {
      sameOriginAllowed = false;
    }

    if (!sameOriginAllowed) {
      try {
        window.top.location.replace(OFFICIAL_URL);
      } catch (err) {
        renderUnauthorizedScreen();
        throw new Error('Protected by OptiFile.online');
      }
    }
  }

  // 3. Immutable runtime config (only exposed on verified hosts)
  var config = Object.freeze({
    brand: 'OptiFile',
    domain: 'optifile.online',
    origin: 'https://optifile.online',
    version: '2026.12',
    clientSideOnly: true
  });

  try {
    Object.defineProperty(window, 'OPTIFILE_CONFIG', {
      value: config,
      writable: false,
      enumerable: true,
      configurable: false
    });
  } catch (e) {
    window.OPTIFILE_CONFIG = config;
  }

  // 4. Clean up any stale legacy Service Workers so visitors always get fresh builds
  if (!isLocalFile && 'serviceWorker' in navigator && typeof navigator.serviceWorker.getRegistrations === 'function') {
    navigator.serviceWorker
      .getRegistrations()
      .then(function (registrations) {
        for (var i = 0; i < registrations.length; i++) {
          registrations[i].unregister();
        }
      })
      .catch(function () {});
  }
})();