// Configuración de Pedidos del Pueblo.
// Mientras SUPABASE_URL y SUPABASE_ANON_KEY estén vacíos, la página corre en MODO DEMO:
// los datos quedan solo en el teléfono que la abre (sirve para probar, no para el pueblo).
window.CONFIG = {
  SUPABASE_URL: '',        // Ej: 'https://abcdefgh.supabase.co'
  SUPABASE_ANON_KEY: '',   // La "Publishable key" (sb_publishable_...) o la "anon" de Supabase. Nunca la "secret"

  APP_NAME: 'Pedidos del Pueblo',
  COUNTRY_CODE: '591',     // Bolivia
  OWNER_PHONE: '60025300', // WhatsApp de quien administra y hace las entregas
  TIMEZONE: 'America/La_Paz',

  // Las cuentas se identifican por número de celular. Supabase pide un correo,
  // así que se arma uno interno con el número. Nunca se envían correos.
  EMAIL_DOMAIN: 'example.com',

  // Centro del mapa antes de que alguien use el GPS. En Administración > Ajustes puedes
  // fijar el centro de tu pueblo y este valor se ignora.
  DEFAULT_CENTER: { lat: -16.5, lng: -64.0, zoom: 5 }
};
