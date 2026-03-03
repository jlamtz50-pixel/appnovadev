# AppNovaDev — Guía de Deploy

## Stack
- **Framework:** Next.js 14
- **Base de datos:** Supabase (leads / cotizaciones)
- **Email:** Resend (notificaciones gratis hasta 3,000/mes)
- **Hosting:** Vercel

---

## Paso 1 — Supabase: crear la tabla

1. Entra a https://supabase.com → tu proyecto
2. Ve a **SQL Editor**
3. Copia y ejecuta el contenido de `supabase_setup.sql`
4. Guarda tus keys desde **Settings → API**:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## Paso 2 — Resend: email gratis

1. Crea cuenta en https://resend.com (gratis)
2. Ve a **API Keys → Create API Key**
3. Copia la key → `RESEND_API_KEY`
4. En **Domains**, agrega y verifica tu dominio (o usa el sandbox para pruebas)

> 💡 Si aún no tienes dominio, en Resend puedes enviar desde `onboarding@resend.dev` temporalmente para pruebas.

---

## Paso 3 — Subir a GitHub

```bash
git init
git add .
git commit -m "AppNovaDev initial commit"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/appnovadev.git
git push -u origin main
```

---

## Paso 4 — Deploy en Vercel

1. Entra a https://vercel.com → **Add New Project**
2. Importa tu repo de GitHub
3. En **Environment Variables** agrega:

| Variable | Valor |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | https://xxx.supabase.co |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | tu anon key |
| `RESEND_API_KEY` | re_xxxxxxxxx |
| `NOTIFY_EMAIL` | tu@email.com |

4. Click **Deploy** — listo en ~2 minutos ✅

Tu sitio quedará en: **https://appnovadev.vercel.app**

---

## Ver los leads recibidos

En Supabase → **Table Editor → cotizaciones** verás todos los leads con:
- Nombre, empresa, teléfono
- Solución de interés
- Notas
- Estado (nuevo / contactado / cerrado)
- Fecha y hora

---

## Actualizar el sitio

Cada vez que hagas `git push`, Vercel redespliega automáticamente en segundos.
