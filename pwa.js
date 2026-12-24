// Registers the offline service worker and shows an "Install app" option.
(() => {
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

  const btn = document.getElementById("install-btn");
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  if (standalone) return;

  let deferred;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault(); deferred = e; btn.hidden = false;
  });
  btn.addEventListener("click", async () => {
    if (!deferred) return;
    deferred.prompt(); await deferred.userChoice; deferred = null; btn.hidden = true;
  });
  window.addEventListener("appinstalled", () => { btn.hidden = true; });

  // iPhone/iPad Safari has no install prompt: show a short how-to once.
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (isIOS && !localStorage.getItem("ios-hint-seen")) {
    const hint = document.getElementById("ios-hint");
    hint.hidden = false;
    document.getElementById("ios-close").onclick = () => { hint.hidden = true; localStorage.setItem("ios-hint-seen", "1"); };
  }
})();
