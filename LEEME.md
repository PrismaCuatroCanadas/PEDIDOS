# Pedidos del Pueblo

Página para pedir comida en un pueblo chico. Hecha para usarse desde el celular.

- **Clientes:** se registran con nombre completo y WhatsApp, eligen restaurante, marcan su ubicación con GPS, pagan con QR y siguen su pedido.
- **Restaurantes:** se registran con su ubicación, suben productos con foto y precio, y cada día confirman qué hay antes de abrir. Pueden abrir y cerrar cuando quieran.
- **Administrador (tú, 60025300):** apruebas restaurantes, confirmas pagos, ves el mapa de cada entrega y cuánto te pagan por envío.
- **Tiendas:** aparece como "Muy pronto".
- **Delivery:** aparece como "No disponible por ahora". Por ahora las entregas las haces tú.

Todo es gratis: GitHub Pages para la página y Supabase (plan gratuito) para cuentas, fotos y pedidos.

---

## Probar primero sin configurar nada

Abre `index.html` desde un servidor local o súbelo a GitHub Pages tal como está. Mientras `js/config.js` no tenga datos de Supabase, la página corre en **modo demo**: todo queda guardado solo en ese teléfono. Sirve para ver cómo funciona. Usuario administrador de prueba: `60025300` / `admin123`.

---

## Ponerlo en marcha de verdad (unos 30 minutos)

### 1. Crear la base de datos (Supabase)
1. Entra a https://supabase.com y crea una cuenta gratis.
2. **New project**. Ponle un nombre, una contraseña de base de datos (guárdala) y la región más cercana a ti.
3. En el menú izquierdo: **Authentication → Sign In / Providers → Email**. **Apaga "Confirm email"** y guarda. Es importante: las cuentas se identifican por celular y nunca se envían correos.
4. En el menú izquierdo: **SQL Editor → New query**. Pega todo el contenido de `supabase/schema.sql` y toca **Run**. Debe decir "Success".
5. Copia dos datos del proyecto:
   - **Project URL** (termina en `.supabase.co`).
   - La **clave pública**. Supabase la llama ahora **Publishable key** y empieza con `sb_publishable_`. Búscala en **Settings → API Keys** (el engranaje al fondo del menú izquierdo) o en el botón **Connect** de arriba. Si tu panel todavía muestra la clave **anon public** (una clave larga que empieza con `eyJ`), esa también sirve.

### 2. Conectar la página
Abre `js/config.js` y pega esos dos datos:

```js
SUPABASE_URL: 'https://TU-PROYECTO.supabase.co',
SUPABASE_ANON_KEY: 'sb_publishable_...',
```

Esa clave es pública por diseño. Lo que protege los datos son las reglas del archivo `schema.sql`. **Nunca pegues aquí una clave "secret" ni "service_role".**

### 3. Subir a GitHub Pages
1. En https://github.com crea un repositorio nuevo (público).
2. Descomprime el zip y sube **el contenido** de la carpeta `pueblo-pedidos` (**Add file → Upload files**), no la carpeta en sí. Al terminar, en la primera pantalla del repositorio deben verse directamente `index.html`, `LEEME.md` y las carpetas `css`, `js`, `vendor` y `supabase`. Si ves una sola carpeta llamada `pueblo-pedidos`, los archivos quedaron un nivel más adentro: abre la página con `/pueblo-pedidos/` al final de la dirección, o vuelve a subirlos sin esa carpeta. La carpeta `vendor` es obligatoria (trae el mapa y la conexión con Supabase).
3. **Settings → Pages → Build and deployment**: Source = "Deploy from a branch", Branch = `main`, carpeta `/ (root)`. Guarda.
4. En un par de minutos tendrás la dirección `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

### 4. Hacerte administrador
1. Abre tu página y toca **Menú → Crear cuenta de cliente**. Usa tu número `60025300` y una contraseña.
2. En Supabase, **SQL Editor**, ejecuta una sola vez:
   ```sql
   update public.profiles set role = 'admin' where phone = '60025300';
   ```
3. Cierra sesión y vuelve a ingresar. Verás **Administración** en el menú.
4. En **Administración → Ajustes**:
   - Sube la imagen del **QR de cobro** de tu banco.
   - Toca **Usar mi ubicación como centro** estando en tu pueblo y guarda.
   - Ajusta el costo de envío (por defecto: Bs 5 base + Bs 2 por km, mínimo Bs 5, hasta 6 km).

---

## Si la página se queda en "Cargando…"

La página ahora muestra en pantalla qué falló si no arranca en 12 segundos. Mira ese mensaje:

- **"No se pudo cargar el archivo: /js/…" o "/vendor/…":** falta ese archivo o está en otra carpeta. Revisa en GitHub que existan las carpetas `js`, `css` y `vendor` junto a `index.html`.
- **"No se leyó js/config.js":** al editar `config.js` se borró una comilla, una coma o el punto y coma. Cada línea debe quedar como `SUPABASE_URL: 'https://...supabase.co',` (con las comillas y la coma al final).
- **Sale una pantalla en blanco o la versión vieja:** espera 2 minutos y recarga. GitHub Pages tarda en publicar los cambios. En **Settings → Pages** debe decir "Your site is live".
- **"El servidor tarda mucho en responder":** revisa tu internet. Si Supabase estuvo una semana sin visitas, entra a su panel y toca **Restore project**.

---

## Cómo se usa cada día

**Restaurante nuevo**
1. Menú → **Agregar mi restaurante**: nombre, foto, ubicación en el mapa, referencia, nombre del dueño, celular y contraseña.
2. Queda **"En revisión"** y ve un **código de 6 dígitos**. Lo envía por WhatsApp al administrador con un botón.
3. El administrador lo ve en **Administración → Restaurantes**, comprueba que el código coincide y toca **Aprobar**.
4. El restaurante sube sus productos. Cada mañana entra a **Productos**, desmarca lo que no hay y toca **Confirmar y abrir hoy**. No puede abrir sin confirmar. Al terminar el día toca el interruptor para cerrar.

**Cliente**
1. Elige restaurante y productos, marca su ubicación (GPS o tocando el mapa) y ve el envío calculado.
2. Hace el pedido y le sale el **QR con el monto exacto**. Paga desde su app del banco y sube la captura del comprobante.
3. El administrador compara el comprobante con su banco y toca **Confirmar pago**. **Recién ahí** el pedido le llega al restaurante.
4. El cliente ve el avance (confirmado, preparando, listo, en camino, entregado).

**Entregas (tú)**
En **Administración → Entregas** ves cada pedido pagado: dónde recoger y dónde entregar, botones **Cómo llegar** (abren Google Maps), botones de WhatsApp para el restaurante y el cliente, un mapa con los dos puntos y cuánto ganas por el envío.

---

## Lo que NO hace (para que no te sorprenda)

- **No envía códigos ni contraseñas automáticamente por WhatsApp.** Eso necesita servicios de pago (WhatsApp Business API o SMS). En su lugar, la persona elige su contraseña al registrarse, y para restaurantes el número se confirma con un código que ellos te envían por WhatsApp. Si alguien olvida su contraseña, te escribe por WhatsApp y tú le fijas una nueva en Supabase: **Authentication → Users**, busca `591` + su número (por ejemplo `59171234567@example.com`), abre el usuario y cambia su contraseña. Los nombres exactos del menú de Supabase pueden variar un poco. Luego se la avisas por WhatsApp.
- **"Persona real" se comprueba así:** nombre completo con apellido, número de WhatsApp y **verificación automática con el primer pedido pagado** (si pagó, tu banco ya mostró el nombre de quien pagó). No hay verificación de carnet.
- **Los avisos con sonido funcionan solo con la pantalla abierta.** Una página web no puede sonar con el teléfono bloqueado. Por eso cada pedido tiene también botones de WhatsApp. Si más adelante quieres avisos con el teléfono bloqueado, hay que hacer una aplicación instalable.
- **El pago no se verifica solo.** Tú ves la captura y confirmas contra tu banco. Con pocos pedidos al día es lo más simple y seguro.
- **La distancia es en línea recta**, no por calles.
- **Supabase gratis pausa el proyecto si pasa una semana sin ninguna visita.** Se reactiva entrando al panel de Supabase y tocando "Restore". Con pedidos diarios no pasa.
- **Fotos:** se reducen solas en el celular antes de subirse para no gastar el espacio gratuito (1 GB).
- **Privacidad:** el restaurante ve solo el primer nombre del cliente y los productos, nunca su teléfono ni su dirección. Los comprobantes de pago solo los ven el cliente y tú.

---

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La página |
| `css/style.css` | Colores y formato |
| `js/config.js` | **Aquí pegas los datos de Supabase** |
| `js/app.js` | Pantallas y lógica |
| `js/api-supabase.js` | Conexión real con la base de datos |
| `js/api-demo.js` | Modo demo (todo en el teléfono) |
| `js/util.js` | Funciones de apoyo |
| `supabase/schema.sql` | Tablas, reglas de seguridad y cálculo de envío |
| `vendor/` | Mapa (Leaflet) y conexión con Supabase, ya incluidos para no depender de servidores externos |
| `.nojekyll` | Evita que GitHub Pages procese los archivos |
