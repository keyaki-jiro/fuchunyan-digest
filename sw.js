// ホーム画面に追加（Android の Chrome で「インストール」できるようにするための最小限の service worker。2026-12-09）
// キャッシュはしない：同じサイトのページの読み込み（GET）を、そのままネットワークから取るだけ（毎日作り直すページなので古い版を出さない）。
// 電波がないときだけ、短いお知らせを出す。ほかのサイト・POST（クリック数の送信など）には手を出さない。
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin || req.mode !== "navigate") return;
  e.respondWith(fetch(req).catch(function () {
    return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>fuchu-one</title>' +
      '<p style="font-family:sans-serif;padding:2rem;line-height:1.8">インターネットにつながっていないため、ページを開けませんでした。<br>電波のよいところで、もう一度お試しください。</p>',
      { headers: { "Content-Type": "text/html; charset=utf-8" } });
  }));
});
