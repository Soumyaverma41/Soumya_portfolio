import { Router } from 'express';
import { getProjects } from '../controllers/projectController.js';

const router = Router();

// GET /api/projects
router.get('/', getProjects);

export default router;
