import Profile from '../models/Profile.js';
import { isDBConnected } from '../config/db.js';

export async function getProfile(_req, res, next) {
  try {
    if (!isDBConnected()) {
      return res.status(503).json({
        success: false,
        message: 'Database is not connected. Configure MONGODB_URI in server/.env and run npm run seed.',
      });
    }

    const profile = await Profile.findOne({ slug: 'primary' }).lean();

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: 'Profile data not found. Run "npm run seed" to populate the database.',
      });
    }

    res.json({
      success: true,
      data: profile,
    });
  } catch (error) {
    next(error);
  }
}
