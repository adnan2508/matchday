self.addEventListener("push", e => {
  const d = e.data.json();
  e.waitUntil(self.registration.showNotification(d.title, { body: d.body, icon: "icon.png" }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = new URL("./?match=1", self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: "window" }).then(w => w[0] ? w[0].navigate(url).then(c => c.focus()) : clients.openWindow(url)));
});
