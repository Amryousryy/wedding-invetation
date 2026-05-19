# Wedding Invitation Builder

A professional wedding and engagement invitation website builder. Create beautiful, shareable invitation pages with RSVP, photo galleries, countdown timers, and WhatsApp sharing.

## Tech Stack

- **Framework:** Next.js 16 App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Database:** MongoDB Atlas (Mongoose)
- **Authentication:** NextAuth.js (Credentials)
- **Media:** Cloudinary
- **Animations:** Framer Motion
- **Validation:** Zod

## Getting Started

### Prerequisites

- Node.js 20+
- MongoDB Atlas account (or local MongoDB)
- Cloudinary account (for image uploads)

### Environment Setup

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

Required variables:

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `NEXTAUTH_SECRET` | Random secret for NextAuth (generate with `openssl rand -base64 32`) |
| `NEXTAUTH_URL` | Your app URL (http://localhost:3000 for development) |
| `ADMIN_EMAIL` | Admin login email |
| `ADMIN_PASSWORD` | Admin login password |
| `CLOUDINARY_CLOUD_NAME` | Your Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Your Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Your Cloudinary API secret |
| `NEXT_PUBLIC_APP_URL` | Public app URL (used for share links) |

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000/admin/login](http://localhost:3000/admin/login) to access the admin dashboard.

### Seed Demo Data

To create a demo invitation for testing:

```bash
npm run seed
```

This creates a published invitation at `/invite/ahmed-and-fatima`.

## Features

### Admin Dashboard
- Create, edit, publish/unpublish, and delete invitations
- Upload cover and gallery images via Cloudinary
- View RSVP responses with statistics
- Export RSVP data to CSV
- Track invitation page views

### Public Invitation Page
- Mobile-first, responsive design
- Three themes: Luxury Arabic, Modern Minimal, Floral Romantic
- Customizable colors and fonts
- Full-screen hero with optional cover image
- Countdown timer
- Photo gallery with lightbox
- RSVP form
- Google Calendar integration
- WhatsApp sharing and contact
- Background music toggle

## Deployment

This project is ready for deployment on Vercel.

1. Push your code to GitHub
2. Import the repository in Vercel
3. Add all environment variables from `.env.example`
4. Set `NEXTAUTH_URL` to your production URL
5. Set `NEXT_PUBLIC_APP_URL` to your production URL
6. Deploy

### Production Checklist

- [ ] `NEXTAUTH_URL` points to production URL
- [ ] `NEXT_PUBLIC_APP_URL` points to production URL
- [ ] `NEXTAUTH_SECRET` is a strong random value
- [ ] `ADMIN_EMAIL` and `ADMIN_PASSWORD` are changed from defaults
- [ ] MongoDB Atlas IP whitelist includes Vercel
- [ ] Cloudinary upload preset is configured if needed
