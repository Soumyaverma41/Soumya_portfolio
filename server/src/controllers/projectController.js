import Project from '../models/Project.js';
import { isDBConnected } from '../config/db.js';

export async function getProjects(req, res, next) {
  try {
    if (!isDBConnected()) {
      return res.status(503).json({
        success: false,
        message: 'Database is not connected. Configure MONGODB_URI in server/.env and run npm run seed.',
      });
    }

    const filter = {};
    if (req.query.featured === 'true') {
      filter.featured = true;
    }
    if (req.query.category && req.query.category !== 'All') {
      filter.category = req.query.category;
    }

    const projects = await Project.find(filter).sort({ order: 1, createdAt: 1 }).lean();

    res.json({
      success: true,
      count: projects.length,
      data: projects,
    });
  } catch (error) {
    next(error);
  }
}
