import mongoose from 'mongoose';

const skillItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const timelineItemSchema = new mongoose.Schema(
  {
    role: { type: String, required: true, trim: true },
    organization: { type: String, required: true, trim: true },
    period: { type: String, trim: true, default: '' },
    location: { type: String, trim: true, default: '' },
    type: {
      type: String,
      enum: ['education', 'training', 'experience'],
      default: 'education',
    },
    description: { type: String, required: true, trim: true },
    highlights: { type: [String], default: [] },
  },
  { _id: false }
);

const profileSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      unique: true,
      default: 'primary',
    },
    name: { type: String, required: true, trim: true },
    initials: { type: String, trim: true, default: 'SV' },
    title: { type: String, required: true, trim: true },
    roles: { type: [String], default: [] },
    tagline: { type: String, trim: true, default: '' },
    bio: { type: String, required: true, trim: true },
    location: { type: String, trim: true, default: 'India' },
    careerFocus: { type: String, trim: true, default: 'Software Development' },
    availability: { type: String, trim: true, default: '' },
    email: { type: String, required: true, trim: true },
    resumeUrl: { type: String, trim: true, default: '' },
    githubUsername: { type: String, trim: true, default: '' },
    socialLinks: {
      github: { type: String, trim: true, default: '' },
      linkedin: { type: String, trim: true, default: '' },
      twitter: { type: String, trim: true, default: '' },
    },
    skills: { type: [skillItemSchema], default: [] },
    education: { type: [timelineItemSchema], default: [] },
    training: { type: [timelineItemSchema], default: [] },
    experience: { type: [timelineItemSchema], default: [] },
  },
  {
    timestamps: true,
  }
);

const Profile = mongoose.model('Profile', profileSchema);

export default Profile;
