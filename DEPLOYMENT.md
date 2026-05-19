# Deployment Guide — Wedding Invitation Builder

## One-Click Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push this repository to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the GitHub repository
4. Add environment variables (see below)
5. Deploy

## Environment Variables

Set these in Vercel > Project > Settings > Environment Variables:

| Variable | Required | Description | Example |
|---|---|---|---|
| `MONGODB_URI` | Yes | MongoDB Atlas connection string | `mongodb+srv://user:pass@cluster.mongodb.net/wedding-invitations?retryWrites=true&w=majority` |
| `NEXTAUTH_SECRET` | Yes | Random string for session encryption | Generate: `openssl rand -base64 32` |
| `NEXTAUTH_URL` | Yes | Production URL (no trailing slash) | `https://your-domain.vercel.app` |
| `ADMIN_EMAIL` | Yes | Admin login email | `admin@yourdomain.com` |
| `ADMIN_PASSWORD` | Yes | Admin login password (strong) | Min 8 chars, mixed case + numbers |
| `CLOUDINARY_CLOUD_NAME` | Yes | Cloudinary cloud name | From Cloudinary Dashboard |
| `CLOUDINARY_API_KEY` | Yes | Cloudinary API key | From Cloudinary Dashboard |
| `CLOUDINARY_API_SECRET` | Yes | Cloudinary API secret | From Cloudinary Dashboard |
| `NEXT_PUBLIC_APP_URL` | Yes | Public URL for share links | `https://your-domain.vercel.app` |
| `NEXT_PUBLIC_SALES_WHATSAPP` | No | Sales WhatsApp number for CTA button | `201234567890` |

## Pre-Deployment Checklist

- [ ] `NEXTAUTH_URL` is set to the production URL (not localhost)
- [ ] `NEXT_PUBLIC_APP_URL` matches `NEXTAUTH_URL`
- [ ] `NEXTAUTH_SECRET` is a strong, unique value
- [ ] `ADMIN_EMAIL` and `ADMIN_PASSWORD` are changed from defaults
- [ ] MongoDB Atlas > Network Access > Add `0.0.0.0/0` (allow all) or Vercel IPs
- [ ] Cloudinary account is active and API credentials are valid
- [ ] Build passes locally: `npm run build`

## Post-Deployment Checklist

- [ ] Admin login works at `/admin/login`
- [ ] Can create and publish an invitation
- [ ] Public invitation page loads at `/invite/[slug]`
- [ ] RSVP form submits successfully
- [ ] Images upload to Cloudinary
- [ ] WhatsApp share links work
- [ ] Google Calendar links work
- [ ] Copy link works
- [ ] Draft invitations return 404
- [ ] Invalid slugs return 404

## Seed Demo Data

After deployment, run the seed script to create a demo invitation:

```bash
# Local: runs against local MongoDB
npm run seed

# For production: run the script with production MongoDB URI
MONGODB_URI="your-production-uri" node scripts/seed.mjs
```

## Domain Setup (Optional)

1. Go to Vercel > Project > Domains
2. Add your custom domain
3. Update DNS records as instructed
4. Update `NEXTAUTH_URL` and `NEXT_PUBLIC_APP_URL` to the custom domain

## Troubleshooting

**Build fails:**
- Check all env variables are set in Vercel
- Run `npm run build` locally to identify the issue

**Login doesn't work:**
- Verify `ADMIN_EMAIL` and `ADMIN_PASSWORD` are set correctly
- Verify `NEXTAUTH_SECRET` is set
- Verify `NEXTAUTH_URL` matches the deployment URL exactly

**Images don't upload:**
- Verify Cloudinary credentials
- Check file size (max 5MB)
- Check file type (JPG, PNG, WebP, GIF only)

**MongoDB connection fails:**
- Verify `MONGODB_URI` is correct
- Check Atlas Network Access includes Vercel IPs
