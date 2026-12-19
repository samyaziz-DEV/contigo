importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyC3KkPXbLgCId_y14BIveAx42S7531-Tzc",
  authDomain: "contigo-app1.firebaseapp.com",
  projectId: "contigo-app1",
  storageBucket: "contigo-app1.firebasestorage.app",
  messagingSenderId: "327228052608",
  appId: "1:327228052608:web:52a65872e8b49d42ae4265"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || 'Contigo 🚨';
  const options = {
    body: payload.notification?.body || '',
    icon: 'icon.png',
    badge: 'icon.png',
    vibrate: [300, 150, 300, 150, 300],
    requireInteraction: true
  };
  self.registration.showNotification(title, options);
});
