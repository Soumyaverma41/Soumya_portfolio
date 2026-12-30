import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Project from './models/Project.js';
import Profile from './models/Profile.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('[SEED] MONGODB_URI is missing. Copy server/.env.example to server/.env first.');
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    console.log('[SEED] Connected to MongoDB.');

    const dataPath = path.join(__dirname, 'data', 'seedData.json');
    const raw = await fs.readFile(dataPath, 'utf-8');
    const { profile, projects } = JSON.parse(raw);

    await Profile.findOneAndUpdate(
      { slug: profile.slug || 'primary' },
      profile,
      { upsert: true, new: true, runValidators: true }
    );
    console.log('[SEED] Profile upserted.');

    await Project.deleteMany({});
    const insertedProjects = await Project.insertMany(projects);
    console.log(`[SEED] Inserted ${insertedProjects.length} projects.`);

    console.log('[SEED] Database seeded successfully.');
  } catch (error) {
    console.error('[SEED] Failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
