export type TemplateId =
  | 'emerald-elegance'
  | 'blush-romance'
  | 'golden-dusk'
  | 'midnight-glam'
  | 'rose-gold'
  | 'party-pop'
  | 'celestial-blue'
  | 'olive-garden'
  | 'velvet-royal'
  | 'sunrise-fest'
  | 'arctic-frost'
  | 'neon-night'
  | 'saffron-mahal';
export type CategoryId = 'wedding' | 'birthday' | 'engagement' | 'nikkah' | 'anniversary';

export interface EventItem {
  name: string;
  date: string;
  time?: string;
  venueName?: string;
  venueAddress?: string;
  venueMapUrl?: string;
}

export interface RSVP {
  _id?: string;
  name: string;
  attending: boolean;
  message?: string;
  guests: number;
  createdAt?: string;
}

export interface Invitation {
  _id: string;
  shareId: string;
  templateId: TemplateId;
  category: CategoryId;

  // Names
  person1: string;
  person2?: string;

  // Person photos
  person1Photo?: string;
  person2Photo?: string;

  // Parent names
  person1Father?: string;
  person1Mother?: string;
  person2Father?: string;
  person2Mother?: string;

  // Primary event
  eventDate: string;
  eventTime?: string;
  venueName?: string;
  venueAddress?: string;
  venueMapUrl?: string;

  // Multiple events (Haldi, Wedding, Reception etc.)
  events: EventItem[];

  // Content
  customMessage?: string;
  coupleStory?: string;

  // Media
  heroPhoto?: string;
  photos: string[];
  videoUrl?: string;
  musicUrl?: string;

  // RSVP
  rsvpEnabled: boolean;
  rsvpDeadline?: string;
  rsvps: RSVP[];

  // Settings
  isPublished: boolean;
  views: number;
  createdAt: string;
  updatedAt: string;
}

export interface InvitationFormData {
  shareId: string;
  templateId: TemplateId;
  category: CategoryId;
  person1: string;
  person2?: string;
  person1Photo?: string;
  person2Photo?: string;
  person1Father?: string;
  person1Mother?: string;
  person2Father?: string;
  person2Mother?: string;
  eventDate: string;
  eventTime?: string;
  venueName?: string;
  venueAddress?: string;
  venueMapUrl?: string;
  events?: EventItem[];
  customMessage?: string;
  coupleStory?: string;
  heroPhoto?: string;
  photos?: string[];
  videoUrl?: string;
  musicUrl?: string;
  rsvpEnabled: boolean;
  rsvpDeadline?: string;
  isPublished: boolean;
}
