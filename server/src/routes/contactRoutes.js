import { Router } from 'express';
import { submitContact } from '../controllers/contactController.js';
import { contactRateLimiter } from '../middleware/rateLimiter.js';
import { contactSchema, validateBody } from '../middleware/validate.js';

const router = Router();

// POST /api/contact
router.post('/', contactRateLimiter, validateBody(contactSchema), submitContact);

export default router;
