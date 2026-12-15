
importScripts("https://www.gstatic.com/firebasejs/13.1.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/13.1.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDlVgk6XsZ6IyEQxufYDROt0wkNKaySf8g",
  authDomain: "bashwash-c8da2.firebaseapp.com",
  projectId: "bashwash-c8da2",
  storageBucket: "bashwash-c8da2.firebasestorage.app",
  messagingSenderId: "856240707873",
  appId: "1:856240707873:web:386c518728eba4e9114660"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "BAŞWASH";
  const options = {
    body: payload.notification?.body || "Yeni bir bildirimin var.",
    icon: "/bashwash/baswash-ikon/icon-192.png",
    badge: "/bashwash/baswash-ikon/icon-192.png",
    data: payload.data || {}
  };

  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow("/bashwash/"));
});
