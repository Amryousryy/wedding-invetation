export type OccasionType = "wedding" | "engagement" | "katb-ketab";

export type InvitationStatus = "draft" | "published";

export type Template = "luxury-arabic" | "modern-minimal" | "floral-romantic";

export type AttendanceStatus = "attending" | "not_attending" | "maybe";

export interface InvitationTheme {
  template: Template;
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
}

export interface InvitationSettings {
  showCountdown: boolean;
  showGallery: boolean;
  showRSVP: boolean;
  showMusic: boolean;
  showMap: boolean;
}

export interface Invitation {
  _id: string;
  slug: string;
  status: InvitationStatus;
  occasionType: OccasionType;
  groomName: string;
  brideName: string;
  title: string;
  message: string;
  views?: number;
  eventDate: string;
  eventTime: string;
  venueName: string;
  venueAddress: string;
  mapUrl: string;
  coverImage: string;
  galleryImages: string[];
  musicUrl: string;
  whatsappNumber: string;
  theme: InvitationTheme;
  settings: InvitationSettings;
  createdAt: string;
  updatedAt: string;
}

export interface RSVP {
  _id: string;
  invitationId: string;
  guestName: string;
  phone: string;
  attendanceStatus: AttendanceStatus;
  guestsCount: number;
  message: string;
  createdAt: string;
}

export interface DashboardStats {
  totalInvitations: number;
  publishedInvitations: number;
  draftInvitations: number;
  totalRSVPs: number;
}
