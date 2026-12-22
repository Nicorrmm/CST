# Formularios en la web · cómo conectarlos a Google

Los formularios del proceso con clientes viven ahora en somoscst.com, con la
marca de CST, y cada respuesta cae en una hoja de Google de la cuenta
**estoes.cst@gmail.com**, más un correo de aviso.

Mientras no hagas los pasos de esta guía, los formularios funcionan igual,
pero al enviar le dicen al cliente que no se pudo guardar y le ofrecen
mandar sus respuestas por WhatsApp. No se pierde nada.

## Cómo viaja una respuesta

```
Cliente llena el formulario en somoscst.com
        │
        ▼
/api/formularios  (servidor de Vercel)
  revisa: casilla trampa, tiempo mínimo, verificación de Cloudflare,
          y las respuestas con las mismas reglas del formulario
        │  lleva la clave secreta (FORMULARIOS_SECRETO)
        ▼
Apps Script de Google (scripts/google-apps-script/Codigo.gs)
  revisa la clave → escribe la fila → te manda un correo
        │
        ▼
Hoja "CST · Formularios" en estoes.cst@gmail.com
  una pestaña por formulario: Identidad, Brief página web, ...
```

**Por qué hay un paso en el medio (Vercel) y no se manda directo a Google:**
si el navegador hablara directo con Google, la dirección del script y la
clave quedarían a la vista de cualquiera que abra la página, y cualquiera
podría llenarte la hoja de basura. En el servidor quedan escondidas.

## Las direcciones

| Formulario | Dirección | Quién la ve |
|---|---|---|
| Identidad (el del demo gratis) | `somoscst.com/es/demo` y `/en/demo` | Público. Los botones "Quiero mi demo gratis" de cada plan llevan aquí con el plan ya marcado |
| Brief página web | `somoscst.com/es/tu-proyecto/brief/pagina-web` | Se lo mandas tú. Sirve para Web Esencial, Web Profesional y Tienda Online |
| Brief renovación | `somoscst.com/es/tu-proyecto/brief/renovacion` | Se lo mandas tú. Renovación Web |
| Brief software | `somoscst.com/es/tu-proyecto/brief/software` | Se lo mandas tú. Software a Medida |
| Brief plan completo | `somoscst.com/es/tu-proyecto/brief/plan-completo` | Se lo mandas tú. CST Pro |
| Datos del negocio | `somoscst.com/es/tu-proyecto/datos` | Se lo mandas tú, al final |
| Política de datos | `somoscst.com/es/privacidad` | Público, enlazado en el pie y en cada formulario |

Los de "Tu proyecto" no salen en el menú ni en Google (llevan `noindex`).
No tienen clave a propósito: no piden nada sensible y una clave sería una
cosa más que el cliente tiene que pedirte.

**Por qué el brief y los datos van después y no en el demo:** el demo tiene
que ser corto para que la gente lo llene (unos 8 minutos). El brief y los
datos son largos y solo tienen sentido cuando el cliente ya vio su demo,
aceptó la cotización y firmó. Pedírselos antes espanta a quien solo quería
mirar.

---

## Paso 1 · La hoja y el script (en estoes.cst@gmail.com)

1. Entra a Google con **estoes.cst@gmail.com** (no con tu correo personal).
2. Abre **sheets.new**. Ponle de nombre **CST · Formularios**.
3. Menú **Extensiones → Apps Script**. Se abre una pestaña nueva.
4. Borra todo lo que hay en `Código.gs` y pega el contenido de
   `scripts/google-apps-script/Codigo.gs` de este repositorio. Arriba,
   cámbiale el nombre al proyecto a **CST Formularios**. Guarda (ícono de
   disquete).

## Paso 2 · La clave secreta

Es una contraseña larga que solo conocen tu script y tu página. Sin ella,
el script no escribe nada.

1. Abre **PowerShell** en tu computador y pega esto:

   ```powershell
   $b = New-Object byte[] 32; [System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b); [Convert]::ToBase64String($b)
   ```

   Te devuelve algo como `q3Vt…=`. Esa es la clave.
2. Guárdala en tu gestor de contraseñas (por ejemplo Bitwarden). **No la
   pegues en ningún archivo del repositorio ni en un chat.**
3. En Apps Script, ícono del engranaje (**Configuración del proyecto**) →
   abajo, **Propiedades del script → Agregar propiedad del script**:
   - Propiedad: `SECRETO`
   - Valor: la clave
   - **Guardar propiedades del script**

## Paso 3 · Publicar el script

1. Arriba a la derecha, **Implementar → Nueva implementación**.
2. En el engranaje de "Seleccionar tipo", elige **Aplicación web**.
3. Llena así:
   - Descripción: `Formularios CST`
   - Ejecutar como: **Yo (estoes.cst@gmail.com)**
   - Quién tiene acceso: **Cualquier usuario**
4. **Implementar**. Google te pide autorizar: elige la cuenta
   estoes.cst@gmail.com. Si sale "Google no verificó esta app", es normal
   porque la app es tuya: **Configuración avanzada → Ir a CST Formularios**.
   Te pide permiso para la hoja y para mandar correos: son los dos que usa.
5. Copia la **URL de la aplicación web** (termina en `/exec`).
6. Pruébala: ábrela en el navegador. Debe decir *"El script de formularios
   de CST está funcionando."*

**Por qué "Cualquier usuario":** el servidor de Vercel no tiene cuenta de
Google, así que el script tiene que aceptar llamadas de afuera. Lo que lo
protege es la clave del paso 2: sin ella no escribe nada.

**Si algún día cambias el código del script:** Implementar → Administrar
implementaciones → lápiz → Versión: **Nueva versión** → Implementar. Así la
URL no cambia. Ojo: si solo guardas el código y no haces este
paso, el sitio sigue usando la versión vieja.

## Paso 4 · Cloudflare Turnstile (anti-robots, gratis)

Es el cuadrito de "verifica que eres humano". Casi nadie tiene que tocar
nada: Cloudflare lo resuelve solo. El dominio ya está en tu Cloudflare, así
que es rápido.

1. Entra a **dash.cloudflare.com → Turnstile → Add widget**.
2. Nombre: `CST formularios`. Hostname: `somoscst.com`. Modo: **Managed**.
3. Crea el widget y copia la **Site Key** (pública) y la **Secret Key**
   (secreta, al gestor de contraseñas).

**Este paso es obligatorio en el sitio de verdad.** Si en Production falta
`TURNSTILE_SECRET_KEY`, la página no guarda ningún formulario y le ofrece al
cliente mandarlo por WhatsApp. Es a propósito: una hoja abierta a robots sin
que nadie se entere es peor que un formulario que avisa que falló.

## Paso 5 · Las variables en Vercel

Proyecto **cst** → **Settings → Environment Variables**. Agrega:

| Nombre | Valor | Entornos | ¿Sensitive? |
|---|---|---|---|
| `GOOGLE_SCRIPT_URL` | la URL del paso 3 | **Solo Production** | No hace falta |
| `FORMULARIOS_SECRETO` | la clave del paso 2 | **Solo Production** | **Sí** |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | la Site Key | **Solo Production** | No (es pública) |
| `TURNSTILE_SECRET_KEY` | la Secret Key | **Solo Production** | **Sí** |

**Por qué Turnstile solo en Production:** el widget solo funciona en el
dominio que le dijiste (somoscst.com). Las vistas previas de Vercel tienen
otra dirección y ahí el cuadrito fallaría.

**Por qué la clave del script también va solo en Production:** en las
vistas previas no hay Turnstile. Si la clave estuviera ahí, cualquier vista
previa escribiría en la hoja de verdad, con datos de clientes, sin revisar
que quien escribe sea una persona. Sin la clave, el formulario de una vista
previa responde "usa WhatsApp" y no guarda nada. Si algún día necesitas
probar el envío en una vista previa, crea una hoja y un script **de prueba**
con otra clave y pon esas dos variables solo en Preview.

**Si ya las habías puesto en Preview:** en cada una, los tres puntos → Edit →
quita la casilla de Preview → Save.

Después, **Deployments → los tres puntos del último → Redeploy**. Las
variables solo entran en despliegues nuevos.

## Paso 6 · Probar

1. Abre `somoscst.com/es/demo`, llena el formulario con datos de prueba y
   envía.
2. Debe salir "Listo, ya tenemos tus respuestas", llegar una fila a la pestaña **Identidad** y un
   correo a estoes.cst@gmail.com.
3. Borra la fila de prueba.

**Si no llega:** en Apps Script, menú izquierdo **Ejecuciones**, mira si hay
error. Lo más común: la clave de Vercel y la del script no son iguales, o
no hiciste Redeploy.

## Paso 7 · La agenda para la cita del demo (opcional, gratis)

Sirve para que, al terminar el formulario del demo, el cliente escoja día y
hora ahí mismo y la cita caiga sola en tu Google Calendar. Es la página de
citas de Google Calendar: con una cuenta normal de Gmail es gratis. Lo que
Google cobra aparte (recordatorios por correo, cobrar la cita) no hace falta.

1. Desde el computador, entra a calendar.google.com con la cuenta en la que
   quieres recibir las citas.
2. Arriba a la izquierda: **Crear → Agenda de citas** (en inglés,
   *Appointment schedule*).
3. Ponle un nombre que el cliente entienda, por ejemplo "Cita para ver tu
   demo · CST", y la duración (por ejemplo 30 minutos).
4. Marca tus horarios disponibles por día.
5. Busca la opción del **tiempo mínimo antes de la cita** (en inglés,
   *Minimum time before the appointment starts*) y ponla en por lo menos
   2 días: así te da tiempo de tener el demo listo antes de la cita.
6. En **Conferencias de Google Meet**, déjalo activo si la cita es en línea.
7. Guarda.
8. Abre la agenda que creaste → **Compartir** → copia el **enlace de la
   página de reservas** y pásamelo. No es secreto: es una página pública.

Ese enlace va en `src/data/site.ts` → `AGENDA_URL`. Mientras esté vacío, la
pantalla de "Listo" no muestra la agenda y la cita se cuadra por WhatsApp,
como antes.

Google le pide al cliente su nombre y correo en la agenda: no se llenan
solos con lo que puso en el formulario.

---

## Qué protege a los datos de tus clientes

Todo gratis:

- **La clave secreta** entre la página y el script: nadie más escribe en la
  hoja.
- **Turnstile** de Cloudflare: frena robots sin poner a la gente a buscar
  semáforos y sin rastrearla para publicidad. El servidor revisa además que
  el cuadrito se haya resuelto en somoscst.com y no en otro sitio.
- **Casilla trampa:** invisible para personas; si un robot la llena, se le
  dice "listo" y no se guarda nada.
- **Tiempo mínimo:** nadie llena el formulario en menos de 4 segundos.
- **Límite de envíos:** 5 cada 10 minutos por dirección.
- **Sin filas dobles:** cada envío lleva un número. Si Google tarda y el
  cliente reintenta, el script reconoce el número y no guarda la fila dos
  veces.
- **La clave se compara sin delatarse** por el tiempo que tarda, y si algo
  falla por dentro, el script solo responde "interno". El detalle queda en
  Ejecuciones, donde solo lo ves tú.
- **Revisión en el servidor** con las mismas reglas del formulario: tipos,
  largos, opciones válidas, preguntas que existen.
- **Contra fórmulas en la hoja:** todo se guarda como texto, así nadie puede
  meter `=ALGO()` y hacer que la hoja lo ejecute.
- **Nada sensible:** ningún formulario pide contraseñas, cédulas ni números
  de cuenta. Los accesos se pasan aparte (por ejemplo con Bitwarden Send).
- **Autorización de datos (Ley 1581):** el cliente marca la casilla antes de
  enviar y la política está en `/privacidad`.
- **HTTPS** en todo el camino (Vercel y Google).

## Cuida tú

- **Verificación en dos pasos** en estoes.cst@gmail.com. Si alguien entra a
  esa cuenta, ve todos los formularios.
- **No compartas la hoja** con nadie fuera del equipo. Si alguien necesita
  verla, compártela con su correo, nunca con "cualquier persona con el
  enlace".
- **Borra** las filas de quien te pida borrar sus datos (es su derecho por
  ley) y de los proyectos que no siguieron, cada cierto tiempo.
- **Si descargas la hoja** (CSV o Excel), ábrela con cuidado: al descargar
  se pierde el apóstrofo que protege contra fórmulas. Mejor trabaja en la
  hoja de Google.
- **Los correos de aviso** traen lo que escribió el cliente. Si uno trae un
  enlace raro o te pide algo urgente, desconfía: lo escribió alguien de
  afuera.
