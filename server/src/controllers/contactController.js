import Message from '../models/Message.js';
import { isDBConnected } from '../config/db.js';
import { isEmailConfigured, sendContactEmail } from '../config/mailer.js';

export async function submitContact(req, res, next) {
  try {
    const { name, email, subject, message } = req.body;
    const submittedAt = new Date();

    if (!isEmailConfigured()) {
      return res.status(503).json({
        success: false,
        message:
          'Email service is not configured yet. Please set GMAIL_USER, GMAIL_APP_PASSWORD, and CONTACT_RECEIVER_EMAIL in server/.env.',
      });
    }

    // Only report success after Gmail SMTP actually accepts the email
    await sendContactEmail({
      name,
      email,
      subject,
      message,
      submittedAt,
    });

    // Save to MongoDB as well when connected (non-blocking for email delivery)
    let savedId = null;
    if (isDBConnected()) {
      try {
        const saved = await Message.create({
          name,
          email,
          subject,
          message,
          createdAt: submittedAt,
        });
        savedId = saved._id;
      } catch (dbErr) {
        console.error('[CONTACT] Email sent, but failed to persist message in DB:', dbErr.message);
      }
    }

    return res.status(201).json({
      success: true,
      message: 'Your message has been sent successfully!',
      data: {
        id: savedId,
        name,
        subject,
        createdAt: submittedAt,
      },
    });
  } catch (error) {
    // Avoid exposing raw SMTP auth internals to clients
    if (error.code === 'EAUTH') {
      return res.status(500).json({
        success: false,
        message: 'Email authentication failed. Check GMAIL_USER and GMAIL_APP_PASSWORD on the server.',
      });
    }
    return next(error);
  }
}
