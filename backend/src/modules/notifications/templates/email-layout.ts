export function baseEmailLayout(
  recipientName: string | undefined,
  bodyHtml: string,
  ctaUrl?: string,
  ctaLabel?: string,
): string {
  const greeting = recipientName ? `Hi ${recipientName},` : 'Hi there,';
  const cta =
    ctaUrl && ctaLabel
      ? `<tr><td style="padding-top:24px;">
           <a href="${ctaUrl}" style="background:#111827;color:#ffffff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:600;display:inline-block;">${ctaLabel}</a>
         </td></tr>`
      : '';

  return `
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:32px 0;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;">
    <tr>
      <td align="center">
        <table width="480" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;padding:32px;">
          <tr><td style="font-size:20px;font-weight:700;color:#111827;padding-bottom:16px;">BRidge</td></tr>
          <tr><td style="font-size:15px;color:#374151;line-height:1.6;">${greeting}<br/><br/>${bodyHtml}</td></tr>
          ${cta}
          <tr><td style="padding-top:32px;font-size:12px;color:#9ca3af;">You're receiving this because of your BRidge notification preferences. You can update them anytime in Settings &rarr; Notifications.</td></tr>
        </table>
      </td>
    </tr>
  </table>`;
}
