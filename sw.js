/* ай сайынғы садақа туралы хабарлама */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
 e.waitUntil(self.registration.showNotification(d.title||'Ай сайынғы садақа',{body:d.body||'',icon:'/img/logo.png',badge:'/img/logo.png',tag:'waqf-monthly',data:{url:d.url||'/donate/'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.openWindow(new URL(e.notification.data.url,self.location.origin).href))});
