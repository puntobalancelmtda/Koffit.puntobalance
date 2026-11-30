// Service worker del panel Kóffit: permite instalarlo como app y mostrar notificaciones de pedidos.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {}); // requerido para que se pueda instalar
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => {
    const c = cs.find(x => x.url.includes("panel.html"));
    return c ? c.focus() : self.clients.openWindow("panel.html");
  }));
});
