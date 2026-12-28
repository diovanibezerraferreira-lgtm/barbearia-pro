self.addEventListener("install",event=>{self.skipWaiting();});
self.addEventListener("activate",event=>{event.waitUntil(self.clients.claim());});
self.addEventListener("fetch",event=>{if(event.request.method!=="GET")return;event.respondWith(fetch(event.request));});
self.addEventListener("push",event=>{let d={title:"Barbearia Pro",body:"Você tem um lembrete de agendamento.",url:"/"};try{d={...d,...event.data.json()}}catch{}event.waitUntil(self.registration.showNotification(d.title,{body:d.body,icon:"/icon.svg",badge:"/icon.svg",data:{url:d.url||"/"}}));});
self.addEventListener("notificationclick",event=>{event.notification.close();event.waitUntil(clients.openWindow(event.notification.data?.url||"/"));});