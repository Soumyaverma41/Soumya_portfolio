import { z } from 'zod';

const stripControlChars = (val) => val.replace(/[\r\n\t]+/g, ' ').trim();

export const contactSchema = z.object({
  name: z
    .string({ required_error: 'Name is required' })
    .transform(stripControlChars)
    .pipe(
      z
        .string()
        .min(2, 'Name must be at least 2 characters')
        .max(100, 'Name must be 100 characters or fewer')
    ),
  email: z
    .string({ required_error: 'Email is required' })
    .trim()
    .toLowerCase()
    .email('Please provide a valid email address')
    .max(160, 'Email must be 160 characters or fewer'),
  subject: z
    .string({ required_error: 'Subject is required' })
    .transform(stripControlChars)
    .pipe(
      z
        .string()
        .min(3, 'Subject must be at least 3 characters')
        .max(160, 'Subject must be 160 characters or fewer')
    ),
  message: z
    .string({ required_error: 'Message is required' })
    .trim()
    .min(10, 'Message must be at least 10 characters')
    .max(2000, 'Message must be 2000 characters or fewer'),
  // Optional hidden honeypot field — must stay empty for real users
  website: z.string().max(0, 'Spam submission rejected').optional().default(''),
});

export function validateBody(schema) {
  return (req, _res, next) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (error) {
      next(error);
    }
  };
}
