![Aula: inicio en escritorio y una lección en el móvil con modo oscuro](docs/images/portada.jpg)

# Aula

Plataforma de cursos en línea. Quien estudia encuentra un curso, lo paga con PayPal y sigue su avance lección por lección. Quien enseña publica el contenido y ve sus ventas desde un panel propio.

[Demo](#demo) · [Qué se puede hacer](#qué-se-puede-hacer) · [Cómo funciona](#cómo-funciona) · [Decisiones técnicas](#decisiones-técnicas) · [Ejecutar el proyecto](#ejecutar-el-proyecto)

## Demo

![Recorrido por Aula: buscar un curso, abrir el pago, entrar a una lección y marcarla como completada](docs/images/demo.gif)

Los cursos, las personas y las ventas de las imágenes son inventados.

## Qué se puede hacer

| Encontrar un curso | Pagar con PayPal |
| --- | --- |
| ![Catálogo con filtros por tema](docs/images/catalogo.jpg) | ![Página de pago con los botones de PayPal y el resumen](docs/images/pago.jpg) |
| **Aprender a tu ritmo** | **Administrar los cursos** |
| ![Lección con video, progreso y lista de lecciones](docs/images/leccion.jpg) | ![Panel con ingresos, estudiantes y gráfico de ventas](docs/images/admin.jpg) |

**Estudiantes**
- Buscar cursos sin preocuparse por los acentos y filtrarlos por tema.
- Entrar con Google o con un código enviado por correo, sin contraseña.
- Ver las lecciones, descargar sus recursos y marcarlas como completadas.
- Retomar cada curso desde el inicio y ver cuánto falta para terminarlo.

**Administradores**
- Ver ingresos, ventas y estudiantes, comparados con el mes anterior.
- Crear cursos con un editor de texto enriquecido y guardarlos como borrador.
- Ordenar capítulos y lecciones arrastrándolos.
- Subir imágenes, videos y recursos.

![Editor con los capítulos y las lecciones de un curso](docs/images/estructura.jpg)

### En el móvil

La navegación pasa a la parte inferior, el botón de compra queda siempre a la vista y las lecciones y la descripción se separan en pestañas. También hay modo oscuro.

| Inicio | Curso | Lección en modo oscuro |
|:---:|:---:|:---:|
| <img src="docs/images/movil-inicio.jpg" width="230" alt="Inicio en el móvil con estadísticas y cursos en marcha"> | <img src="docs/images/movil-curso.jpg" width="230" alt="Curso en el móvil con el botón de compra fijo"> | <img src="docs/images/movil-leccion.jpg" width="230" alt="Lección en el móvil con modo oscuro"> |

## Cómo funciona

Una compra crea primero una inscripción pendiente. El curso solo se abre cuando PayPal confirma el cobro.

```mermaid
sequenceDiagram
    actor Estudiante
    participant App as Aula (Next.js)
    participant BD as PostgreSQL
    participant PayPal

    Estudiante->>App: Comprar curso
    App->>BD: Crea la inscripción pendiente con el precio actual
    Estudiante->>App: Elige PayPal o tarjeta
    App->>PayPal: Crea la orden con el monto guardado
    Estudiante->>PayPal: Aprueba el pago
    App->>PayPal: Cobra la orden
    PayPal-->>App: Pago completado
    App->>BD: Activa la inscripción
    App-->>Estudiante: Abre las lecciones
    PayPal->>App: Webhook firmado con el resultado
    App->>BD: Confirma o cancela la inscripción
```

El webhook cubre lo que ocurre después: si el pago se rechaza o se reembolsa, la inscripción se cancela.

## Decisiones técnicas

- **El navegador no decide el precio.** Solo envía qué curso se quiere pagar. El monto sale de la inscripción guardada en la base de datos.
- **Webhooks comprobados.** Antes de cambiar una inscripción, el servidor pide a PayPal que verifique la firma del aviso.
- **El acceso se revisa en el servidor.** Cada lección comprueba que haya una inscripción activa, y cada acción del panel, que la persona sea administradora.
- **Los borradores no se filtran.** Un curso sin publicar solo lo ven los administradores y quienes ya lo compraron, aunque alguien más tenga el enlace.
- **Archivos sin pasar por el servidor.** El navegador sube los videos directamente al almacenamiento con una URL firmada que caduca en una hora.
- **Límite de peticiones y detección de bots.** Arcjet protege las compras, el avance de las lecciones y las subidas; en el acceso, bloquea bots.
- **Configuración validada.** Zod revisa las variables de entorno al cargar el servidor y señala cuál falta.

## Tecnologías

| Área | Herramientas |
|---|---|
| Web | Next.js 16 (App Router), React 19, TypeScript |
| Interfaz | Tailwind CSS 4, shadcn/ui sobre Base UI, Recharts, Tiptap, dnd kit |
| Datos | PostgreSQL, Prisma 7, Zod |
| Acceso | Better Auth (Google y código por correo), Resend |
| Archivos | Tigris, compatible con S3 |
| Pagos | PayPal (Orders API y webhooks) |
| Protección | Arcjet |

## Ejecutar el proyecto

Necesitas Node.js 20.19, 22.12 o 24 en adelante, pnpm, una base de datos PostgreSQL vacía y cuentas en Google Cloud, Resend, Arcjet, Tigris y PayPal Developer.

1. Clona el proyecto e instala las dependencias:

   ```bash
   git clone https://github.com/nazarethcr11/LMS-aula.git
   cd LMS-aula
   pnpm install
   ```

2. Copia [`.env.example`](.env.example) como `.env` y reemplaza los valores. La app no arranca si falta alguna variable obligatoria:

   ```bash
   cp .env.example .env
   ```

3. Crea las tablas y genera el cliente de Prisma:

   ```bash
   pnpm prisma db push
   pnpm prisma generate
   ```

   Usa `db push` y no `migrate`: la migración incluida solo crea las tablas de usuarios.

4. Inicia la app y abre [http://localhost:3000](http://localhost:3000):

   ```bash
   pnpm dev
   ```

La base de datos empieza sin cursos. Para crearlos, inicia sesión una vez y asígnate el rol de administrador:

```sql
UPDATE "user" SET role = 'admin' WHERE email = 'tu@correo.com';
```

El panel está en `/admin`. La primera vez te pedirá completar tu perfil.

<details>
<summary><strong>Configurar los servicios</strong></summary>

- **Google:** añade `http://localhost:3000/api/auth/callback/google` como URI de redirección autorizada.
- **Resend:** el remitente es `onboarding@resend.dev`, que solo entrega correos a la dirección de tu propia cuenta. Para enviar a otras personas, verifica un dominio y cambia el remitente en [`lib/auth.ts`](lib/auth.ts).
- **Tigris:** el bucket debe permitir la lectura pública y aceptar por CORS peticiones `PUT` desde la dirección de la app.
- **PayPal:** con `PAYPAL_ENV="sandbox"` los pagos son de prueba. Crea un webhook hacia `https://tu-dominio/api/webhooks/paypal` con los eventos `PAYMENT.CAPTURE.COMPLETED`, `PAYMENT.CAPTURE.DENIED` y `PAYMENT.CAPTURE.REFUNDED`. PayPal no puede llamar a `localhost`; en local, el curso se activa al terminar el pago, sin necesidad del webhook.

</details>

Para adaptarla, cambia el nombre en [`lib/brand.ts`](lib/brand.ts) y los colores en [`app/globals.css`](app/globals.css).

## Estructura

```text
app/
├── (public)/      Inicio, catálogo, curso, lección, pago y «Mis cursos»
├── (auth)/        Acceso y verificación del correo
├── admin/         Panel de administración
├── api/           Autenticación, archivos, pagos y webhook de PayPal
└── data/          Consultas a la base de datos y control de acceso
components/        Componentes de la interfaz
hooks/             Hooks compartidos
lib/               Configuración de servicios, validaciones y textos
prisma/            Esquema de la base de datos
```

## Limitaciones

- Los videos y recursos están en un bucket público. Las lecciones exigen una inscripción activa, pero quien tenga el enlace directo de un archivo puede abrirlo.
- Los precios se cobran en dólares (USD) y sin decimales.
- Todavía no hay pruebas automatizadas.

Hecho por [Silene Casma](https://github.com/nazarethcr11).
