# Aula

Plataforma de cursos en línea: catálogo público, pago con PayPal, lecciones en video con seguimiento del progreso y un panel para administrar el contenido.

Está hecha con Next.js, TypeScript, Prisma y PostgreSQL.

## Qué se puede hacer

**Sin cuenta**
- Explorar los cursos publicados, buscarlos por texto y filtrarlos por tema.
- Ver la presentación, el temario y el precio de cada curso.

**Con cuenta**
- Entrar con Google o con un código enviado por correo, sin contraseña.
- Comprar cursos con PayPal.
- Ver las lecciones, descargar sus recursos y marcarlas como completadas.
- Seguir el avance de cada curso desde el inicio y desde «Mis cursos».

**Como administrador**
- Ver ingresos, ventas, estudiantes y cursos.
- Crear, editar y eliminar cursos, con editor de texto enriquecido.
- Organizar capítulos y lecciones arrastrándolos.
- Subir imágenes, videos y recursos.

La interfaz se adapta a escritorio, tablet y móvil, y tiene modo claro y oscuro.

## Tecnologías

| Área | Herramientas |
|---|---|
| Aplicación | Next.js 16 (App Router), React 19, TypeScript |
| Interfaz | Tailwind CSS 4, shadcn/ui sobre Base UI, Recharts, Tiptap, dnd kit |
| Datos | PostgreSQL, Prisma 7, Zod |
| Autenticación | Better Auth (Google y código por correo), Resend |
| Archivos | Tigris, compatible con S3, con subidas mediante URL prefirmadas |
| Pagos | PayPal (Orders API y webhooks) |
| Protección | Arcjet (límite de peticiones y detección de bots) |

## Instalación

### Requisitos

- Node.js 20.19, 22.12 o 24 en adelante
- pnpm (probado con la versión 12)
- Una base de datos PostgreSQL vacía
- Cuentas en Google Cloud, Resend, Arcjet, Tigris y PayPal Developer

### Pasos

1. Clona el repositorio, entra en la carpeta e instala las dependencias:

   ```bash
   pnpm install
   ```

2. Copia [`.env.example`](.env.example) como `.env` y reemplaza los valores:

   ```bash
   cp .env.example .env
   ```

   La aplicación no arranca si falta alguna variable obligatoria.

3. Crea las tablas y genera el cliente de Prisma:

   ```bash
   pnpm prisma db push
   pnpm prisma generate
   ```

   Usa `db push` y no `migrate`: la migración incluida solo crea las tablas de usuarios.

4. Inicia la aplicación y abre <http://localhost:3000>:

   ```bash
   pnpm dev
   ```

La base de datos empieza sin cursos. Para crearlos necesitas un [administrador](#crear-un-administrador).

### Configurar los servicios

- **Google:** añade `http://localhost:3000/api/auth/callback/google` como URI de redirección autorizada.
- **Resend:** el remitente es `onboarding@resend.dev`, que solo entrega correos a la dirección de tu propia cuenta. Para enviar a otras personas, verifica un dominio y cambia el remitente en `lib/auth.ts`.
- **Tigris:** el bucket debe permitir la lectura pública y aceptar por CORS peticiones `PUT` desde la dirección de la aplicación.
- **PayPal:** con `PAYPAL_ENV="sandbox"` los pagos son de prueba. Crea un webhook hacia `https://tu-dominio/api/webhooks/paypal` con los eventos `PAYMENT.CAPTURE.COMPLETED`, `PAYMENT.CAPTURE.DENIED` y `PAYMENT.CAPTURE.REFUNDED`. PayPal no puede llamar a `localhost`; en local, el curso se activa al terminar el pago, sin necesidad del webhook.

### Crear un administrador

Inicia sesión una vez para que se cree tu usuario y luego asígnale el rol en la base de datos:

```sql
UPDATE "user" SET role = 'admin' WHERE email = 'tu@correo.com';
```

El panel está en `/admin`. La primera vez te pedirá completar tu perfil.

## Comandos

| Comando | Qué hace |
|---|---|
| `pnpm dev` | Inicia el entorno de desarrollo |
| `pnpm build` | Compila para producción |
| `pnpm start` | Sirve la versión compilada |
| `pnpm lint` | Revisa el código con ESLint |

## Estructura

```text
app/
  (public)/     Inicio, catálogo, curso, lección, pago y «Mis cursos»
  (auth)/       Acceso y verificación del correo
  admin/        Panel de administración
  api/          Autenticación, archivos, pagos y webhook de PayPal
  data/         Consultas a la base de datos y control de acceso
components/     Componentes de la interfaz
hooks/          Hooks compartidos
lib/            Configuración de servicios, validaciones y textos
prisma/         Esquema de la base de datos
```

## Personalización

- **Nombre y descripción:** `lib/brand.ts`
- **Colores, bordes y sombras:** `app/globals.css`
- **Icono:** `app/icon.svg` y `app/favicon.ico`

## Limitaciones

- Los videos y recursos se sirven desde un bucket público. Las páginas de las lecciones exigen una inscripción activa, pero quien tenga el enlace directo de un archivo puede abrirlo.
- Los precios se cobran en dólares (USD) y sin decimales.
- No hay pruebas automatizadas.

## Autoría

Desarrollado por [nazarethcr11](https://github.com/nazarethcr11).
