import { supabase } from '../../lib/supabase'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' })
  }

  const { nombre, empresa, telefono, solucion, notas } = req.body

  // Validación básica
  if (!nombre || !telefono || !solucion) {
    return res.status(400).json({ error: 'Faltan campos requeridos' })
  }

  try {
    // 1. Guardar lead en Supabase
    const { data, error: dbError } = await supabase
      .from('cotizaciones')
      .insert([{
        nombre,
        empresa: empresa || null,
        telefono,
        solucion,
        notas: notas || null,
        estado: 'nuevo',          // nuevo | contactado | cerrado
        created_at: new Date().toISOString()
      }])
      .select()

    if (dbError) throw dbError

    // 2. Enviar email de notificación con Resend
    await resend.emails.send({
      from: 'AppNovaDev <notificaciones@appnovadev.com>',
      to: process.env.NOTIFY_EMAIL,
      subject: `🔔 Nueva cotización de ${nombre} — ${solucion}`,
      html: `
        <div style="font-family:'Segoe UI',sans-serif;max-width:560px;margin:0 auto;background:#fff;border:1px solid #eee;border-radius:8px;overflow:hidden;">
          <div style="background:#0d0d0d;padding:24px 32px;">
            <span style="font-size:1.1rem;font-weight:700;color:#fff;letter-spacing:-.01em;">AppNova<span style="color:#e85d26">Dev</span></span>
          </div>
          <div style="padding:32px;">
            <div style="display:inline-block;background:#fff3ee;color:#e85d26;font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;padding:4px 12px;border-radius:100px;margin-bottom:20px;">Nueva cotización</div>
            <h2 style="font-size:1.3rem;font-weight:700;color:#0d0d0d;margin:0 0 24px;">Tienes un nuevo lead 🎉</h2>
            <table style="width:100%;border-collapse:collapse;">
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;font-size:.82rem;color:#888;font-weight:600;text-transform:uppercase;letter-spacing:.06em;width:120px;">Nombre</td>
                <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;font-size:.9rem;color:#0d0d0d;">${nombre}</td>
              </tr>
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;font-size:.82rem;color:#888;font-weight:600;text-transform:uppercase;letter-spacing:.06em;">Empresa</td>
                <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;font-size:.9rem;color:#0d0d0d;">${empresa || '—'}</td>
              </tr>
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;font-size:.82rem;color:#888;font-weight:600;text-transform:uppercase;letter-spacing:.06em;">Teléfono</td>
                <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;font-size:.9rem;color:#0d0d0d;">
                  <a href="https://wa.me/52${telefono.replace(/\D/g,'')}" style="color:#e85d26;text-decoration:none;">${telefono} → Abrir WhatsApp</a>
                </td>
              </tr>
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;font-size:.82rem;color:#888;font-weight:600;text-transform:uppercase;letter-spacing:.06em;">Solución</td>
                <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;font-size:.9rem;color:#0d0d0d;font-weight:600;">${solucion}</td>
              </tr>
              <tr>
                <td style="padding:10px 0;font-size:.82rem;color:#888;font-weight:600;text-transform:uppercase;letter-spacing:.06em;">Notas</td>
                <td style="padding:10px 0;font-size:.9rem;color:#0d0d0d;">${notas || '—'}</td>
              </tr>
            </table>
            <div style="margin-top:28px;padding:16px;background:#f8f7f4;border-radius:6px;font-size:.8rem;color:#888;">
              Recibido el ${new Date().toLocaleString('es-MX', { timeZone: 'America/Monterrey', dateStyle: 'full', timeStyle: 'short' })}
            </div>
          </div>
        </div>
      `
    })

    return res.status(200).json({ success: true, id: data[0].id })

  } catch (err) {
    console.error('Error cotización:', err)
    return res.status(500).json({ error: 'Error al procesar la solicitud' })
  }
}
