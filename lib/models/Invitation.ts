import mongoose, { Schema, Document } from 'mongoose';

export interface IInvitation extends Document {
  shareId: string;
  templateId: 'emerald-elegance' | 'blush-romance' | 'golden-dusk' | 'midnight-glam' | 'rose-gold' | 'party-pop' | 'celestial-blue' | 'olive-garden' | 'velvet-royal' | 'sunrise-fest' | 'arctic-frost' | 'neon-night' | 'saffron-mahal';
  category: 'wedding' | 'birthday' | 'engagement' | 'nikkah' | 'anniversary';
  person1: string;
  person2?: string;
  person1Photo?: string;
  person2Photo?: string;
  person1Father?: string;
  person1Mother?: string;
  person2Father?: string;
  person2Mother?: string;
  eventDate: Date;
  eventTime?: string;
  venueName?: string;
  venueAddress?: string;
  venueMapUrl?: string;
  events: {
    name: string;
    date: Date;
    time?: string;
    venueName?: string;
    venueAddress?: string;
    venueMapUrl?: string;
  }[];
  customMessage?: string;
  coupleStory?: string;
  heroPhoto?: string;
  photos: string[];
  videoUrl?: string;
  musicUrl?: string;
  rsvpEnabled: boolean;
  rsvpDeadline?: Date;
  rsvps: {
    name: string;
    attending: boolean;
    message?: string;
    guests: number;
    createdAt: Date;
  }[];
  isPublished: boolean;
  views: number;
  createdAt: Date;
  updatedAt: Date;
}

const EventItemSchema = new Schema({
  name: String,
  date: Date,
  time: String,
  venueName: String,
  venueAddress: String,
  venueMapUrl: String,
});

const InvitationSchema = new Schema<IInvitation>(
  {
    shareId: { type: String, unique: true, required: true },
    templateId: {
      type: String,
      enum: ['emerald-elegance', 'blush-romance', 'golden-dusk', 'midnight-glam', 'rose-gold', 'party-pop', 'celestial-blue', 'olive-garden', 'velvet-royal', 'sunrise-fest', 'arctic-frost', 'neon-night', 'saffron-mahal'],
      required: true,
    },
    category: {
      type: String,
      enum: ['wedding', 'birthday', 'engagement', 'nikkah', 'anniversary'],
      required: true,
    },
    person1: { type: String, required: true },
    person2: { type: String },
    person1Photo: { type: String },
    person2Photo: { type: String },
    person1Father: { type: String },
    person1Mother: { type: String },
    person2Father: { type: String },
    person2Mother: { type: String },
    eventDate: { type: Date, required: true },
    eventTime: { type: String },
    venueName: { type: String },
    venueAddress: { type: String },
    venueMapUrl: { type: String },
    events: [EventItemSchema],
    customMessage: { type: String },
    coupleStory: { type: String },
    heroPhoto: { type: String },
    photos: [String],
    videoUrl: { type: String },
    musicUrl: { type: String },
    rsvpEnabled: { type: Boolean, default: false },
    rsvpDeadline: { type: Date },
    rsvps: [
      {
        name: String,
        attending: Boolean,
        message: String,
        guests: Number,
        createdAt: { type: Date, default: Date.now },
      },
    ],
    isPublished: { type: Boolean, default: false },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Invitation =
  mongoose.models.Invitation ||
  mongoose.model<IInvitation>('Invitation', InvitationSchema);
