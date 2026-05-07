/* Recipes — service worker
 * Notifications-only. No caching, no offline support.
 *
 * - install/activate: take over open tabs immediately so the page can use
 *   registration.showNotification on the very next render.
 * - message: page asks "show this notification" because only the SW can
 *   attach a tag/data and receive the click via notificationclick.
 * - notificationclick: focus a recipes tab (or open one) and post the
 *   timer key back to the page so it can acknowledge + reset that timer.
 */

self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || data.type !== "show-notification") return;
  const { title, body, tag, timerKey } = data;
  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      tag,
      data: { timerKey },
      icon: "/icon",
      badge: "/icon",
      renotify: true,
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const timerKey = event.notification.data && event.notification.data.timerKey;
  event.waitUntil(
    (async () => {
      const all = await self.clients.matchAll({
        type: "window",
        includeUncontrolled: true,
      });
      const target = all.find((c) => c.url.endsWith("/")) || all[0];
      if (target) {
        await target.focus();
        target.postMessage({ type: "timer-acknowledged", timerKey });
        return;
      }
      const opened = await self.clients.openWindow("/");
      if (opened && timerKey) {
        opened.postMessage({ type: "timer-acknowledged", timerKey });
      }
    })(),
  );
});
