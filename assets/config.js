/* Site settings. When apiBase points to a deployed NOVA SHOP server, offers, prices,
   payment methods, downloads and videos come live from NOVA Control and override the values below.
   The server must list this site's origin in its CORS_ORIGINS variable. */
window.NOVA_SITE = {
  apiBase: 'https://nova-shop-qgl8.onrender.com',              // e.g. 'https://nova-shop.onrender.com'
  contactEmail: 'smartdising@gmail.com', // public sales address
  contactPhone: '0542493883',             // shown as a call button
  contactWhatsapp: '',      // international format, digits only
  downloads: {              // HTTPS links; empty = "coming soon"
    windows: '',
    android: '',
    ios: '',
    web: 'https://nova-shop-qgl8.onrender.com'
  }
};
