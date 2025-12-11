// Simple service worker register using workbox-window if available; fallback to standard registration
export function registerSW(){
  if('serviceWorker' in navigator){
    navigator.serviceWorker.register('/sw.js').then(reg => {
      console.log('Service worker registered', reg);
    }).catch(err => console.warn('SW registration failed', err));
  }
}
