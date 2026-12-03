export const escapeHtml = (text: string) => text.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', '\'': '&#39;' })[char]!)

// Inline copies of the light tokens, as in supabase/templates: mail clients drop stylesheets.
export function accessRequestMail(name: string, email: string, url: string) {
  return `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Solicitud de acceso a AURA</title></head>
<body style="margin:0;padding:0;background-color:#F7F1E8;color:#39221E;font-family:Inter,'Segoe UI',Helvetica,Arial,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#F7F1E8"><tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:448px;">
<tr><td align="center" style="padding-bottom:24px;border-bottom:1px solid #D2C4B6;"><div style="font-family:Nunito,'Trebuchet MS',Arial,sans-serif;font-size:28px;font-weight:700;letter-spacing:5px;line-height:1;">AURA</div></td></tr>
<tr><td height="24" style="font-size:0;line-height:0;">&nbsp;</td></tr>
<tr><td bgcolor="#FFFFFF" style="padding:32px 24px;background-color:#FFFFFF;border:1px solid #D2C4B6;border-radius:18px;">
<h1 style="margin:0;font-family:'Cormorant Garamond',Georgia,serif;font-size:34px;font-weight:400;line-height:1.1;">Solicitud de acceso</h1>
<p style="margin:20px 0 0;font-size:15px;line-height:1.6;color:#6B5B53;"><strong style="color:#39221E;">${escapeHtml(name)}</strong> (${escapeHtml(email)}) quiere registrarse en el panel de AURA.</p>
<p style="margin:12px 0 24px;font-size:15px;line-height:1.6;color:#6B5B53;">Si lo apruebas tendrá acceso completo al catálogo. Entra al panel para aprobarla o rechazarla.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" bgcolor="#6B443D" style="border-radius:999px;background-color:#6B443D;"><a href="${escapeHtml(url)}" style="display:block;padding:15px 24px;font-size:14px;font-weight:600;line-height:18px;color:#FFFFFF;text-decoration:none;">Ver la solicitud</a></td></tr></table>
<p style="margin:24px 0 0;font-size:13px;line-height:1.6;color:#6B5B53;">Si no conoces a esta persona, recházala o ignora este correo: sin tu aprobación no entra nadie.</p>
</td></tr></table></td></tr></table></body></html>`
}
