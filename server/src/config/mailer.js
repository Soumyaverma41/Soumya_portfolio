import nodemailer from 'nodemailer';

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHeader(value = '') {
  return String(value).replace(/[\r\n]+/g, ' ').trim();
}

export function isEmailConfigured() {
  const user = process.env.GMAIL_USER?.trim();
  const pass = process.env.GMAIL_APP_PASSWORD?.trim();
  const receiver = (process.env.CONTACT_RECEIVER_EMAIL || user)?.trim();
  return Boolean(user && pass && receiver);
}

function createTransporter() {
  const user = process.env.GMAIL_USER?.trim();
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '');

  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user,
      pass,
    },
  });
}

export async function sendContactEmail({ name, email, subject, message, submittedAt }) {
  if (!isEmailConfigured()) {
    const err = new Error(
      'Email service is not configured. Set GMAIL_USER, GMAIL_APP_PASSWORD, and CONTACT_RECEIVER_EMAIL in server/.env.'
    );
    err.statusCode = 503;
    throw err;
  }

  const fromEmail = process.env.GMAIL_USER.trim();
  const toEmail = (process.env.CONTACT_RECEIVER_EMAIL || fromEmail).trim();

  const safeName = sanitizeHeader(name);
  const safeSubject = sanitizeHeader(subject);
  const formattedDate = new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(submittedAt || new Date());

  const mailSubject = `New Portfolio Contact Message – ${safeName}`;

  const textBody = [
    'New Portfolio Contact Message',
    '-----------------------------',
    `Name: ${safeName}`,
    `Email: ${email}`,
    `Subject: ${safeSubject}`,
    `Submitted: ${formattedDate}`,
    '',
    'Message:',
    message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #1C3334; color: #FFFFFF; border-radius: 16px; overflow: hidden; border: 1px solid #376E6F;">
      <div style="background: linear-gradient(90deg, #DA7B93, #367D8A); padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 18px; color: #FFFFFF;">New Portfolio Contact Message</h2>
        <p style="margin: 4px 0 0; font-size: 12px; color: rgba(255,255,255,0.9);">Received on ${escapeHtml(formattedDate)}</p>
      </div>
      <div style="padding: 24px; background: #1C3334;">
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
          <tr>
            <td style="padding: 8px 0; font-size: 12px; color: #DA7B93; font-weight: 600; width: 95px; vertical-align: top;">Name</td>
            <td style="padding: 8px 0; font-size: 14px; color: #FFFFFF;">${escapeHtml(safeName)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-size: 12px; color: #DA7B93; font-weight: 600; vertical-align: top;">Email</td>
            <td style="padding: 8px 0; font-size: 14px; color: #FFFFFF;">
              <a href="mailto:${escapeHtml(email)}" style="color: #7CC0CC; text-decoration: none;">${escapeHtml(email)}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-size: 12px; color: #DA7B93; font-weight: 600; vertical-align: top;">Subject</td>
            <td style="padding: 8px 0; font-size: 14px; color: #FFFFFF;">${escapeHtml(safeSubject)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-size: 12px; color: #DA7B93; font-weight: 600; vertical-align: top;">Date / Time</td>
            <td style="padding: 8px 0; font-size: 14px; color: #E2E8F0;">${escapeHtml(formattedDate)}</td>
          </tr>
        </table>
        <div style="border-top: 1px solid rgba(255,255,255,0.12); padding-top: 16px;">
          <p style="margin: 0 0 8px; font-size: 12px; color: #DA7B93; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Message</p>
          <p style="margin: 0; font-size: 14px; line-height: 1.65; color: #F1F5F9; white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
        <p style="margin: 22px 0 0; font-size: 12px; color: #94A3B8;">
          Tip: Hit <strong>Reply</strong> to respond directly to ${escapeHtml(safeName)} (${escapeHtml(email)}).
        </p>
      </div>
    </div>
  `;

  const transporter = createTransporter();
  const info = await transporter.sendMail({
    from: `"Portfolio Contact" <${fromEmail}>`,
    to: toEmail,
    replyTo: `"${safeName}" <${email}>`,
    subject: mailSubject,
    text: textBody,
    html: htmlBody,
  });

  if (!info.accepted || info.accepted.length === 0) {
    const err = new Error('Email was not accepted by the SMTP server. Please try again later.');
    err.statusCode = 502;
    throw err;
  }

  return info;
}
