This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Acceso al panel de administración

El panel usa Better Auth con PostgreSQL. Configurá `BETTER_AUTH_SECRET` con un secreto aleatorio de al menos 32 caracteres y `BETTER_AUTH_URL` con la URL principal del sitio (`http://localhost:3000` en local). El envío de enlaces usa `EMAIL_USER` y `EMAIL_PASS`.

Para pasar a Better Auth, aplicá la migración y habilitá el correo del administrador con la conexión `DATABASE_URL` del entorno correspondiente.

```bash
npx prisma migrate deploy
npx prisma generate
npm run auth:provision -- admin@example.com
```

El comando conserva el ID de base de datos si el correo ya existe. Para el primer ingreso, abrí `/sign-in` y elegí **Crear o recuperar mi contraseña**. El enlace permite elegir una contraseña nueva. Repetí el comando de alta únicamente para los correos que deban tener acceso al panel.

En producción, aplicá la migración y habilitá al administrador antes de publicar el cambio en Vercel. Conservá las variables de Clerk durante la transición para poder volver al despliegue anterior si hace falta.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
