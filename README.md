# cliprovo

Next.js App Router, TypeScript, Tailwind CSS, MongoDB and Resend. The public site is prerendered. Enquiries, dashboard, server actions and export require a Node.js server (not a static export).

## Run

Use Node.js 22.13+ or 24 LTS. Run `npm ci`, copy `.env.example` to `.env.local`, then run `npm run dev`. Open [the homepage](http://localhost:3000/) or [admin](http://localhost:3000/admin/). Restart after editing the environment. The marketing pages work without credentials; storage is never simulated.

- **MongoDB:** set `MONGODB_URI` and `MONGODB_DB`. For local MongoDB use `mongodb://127.0.0.1:27017`. Allow the app to read, write and create indexes in its own database. In production use a dedicated user, restricted network access, TLS and backups.
- **Admin:** set `ADMIN_USERNAME` and a unique randomly generated `ADMIN_PASSWORD` (minimum 16 characters). Use HTTPS in production. Sessions expire after eight hours. Rotating either credential invalidates sessions. The dashboard and CSV independently require a live session. Protect downloaded CSVs as customer data.
- **Resend:** verify the sender domain, set `RESEND_FROM`, `RESEND_API_KEY` and `ADMIN_EMAIL`, and test both inboxes before launch. The API responds only after the database write. Next.js `after()` attempts both emails; accepted, failed and outstanding deliveries are recorded separately. “Sent” means accepted by Resend, not proof of inbox delivery. Use **Retry unsent notifications** inside a record for failed or interrupted sends. Check outstanding notifications regularly; retries are manual.
- **Spam controls:** a honeypot and MongoDB-backed 15-minute rate limits apply. Set `TRUSTED_IP_HEADER` only to a client-IP header overwritten by your trusted ingress. Otherwise the request limit is shared across visitors; per-email limits still apply.
- **Public contacts:** replace `CONTACT_EMAIL` and set the WhatsApp number including country code and full HTTPS social profile URLs. Empty channels are hidden. Rebuild to refresh static content.

## Content and launch

- `src/data/catalog.ts`: service labels, portfolio and reel. Store H.264 video at `public/media/<id>.mp4` and WebP thumbnails at `public/media/<image>.webp`. Keep IDs stable or update sample references in `src/data/services.ts`. The initial motion studies are illustrative, not client work. See `public/media/credits.txt`. Replace them with approved, rights-cleared footage and add captions for spoken work. Set `published` to the verified ISO upload date only for genuine work; this removes the sample label and enables VideoObject markup.
- `src/data/blog.ts`: replace the visible sample drafts and verify bylines. Add a real ISO `published` date after editorial approval. Drafts are accessible to visitors but excluded from the sitemap and marked noindex. The listing is indexable when at least one article is published.
- Confirm company details, retention practices and legal text with the business before launch. Set up `https://www.cliprovo.com/` as the canonical host, redirect aliases, and submit `/sitemap.xml` to search engines. Canonical configuration is in `src/components/Page.tsx`. Deploy with `npm run build` and `npm start` or an equivalent Next.js host supporting `after()`.

## Verify

Run `npm run lint`, `npx playwright install chromium --only-shell`, then `npm test`. The suite builds production pages and launches a local server on port 3198 (override `TEST_PORT` if needed), an isolated disposable MongoDB process and a loopback mail receiver for the Resend SDK. The first run downloads MongoDB. No real customer email is sent.

Checks include metadata, mobile layout, showreel playback, lead attribution, validation, interrupted submissions, notification failure and retry, dashboard access, filters, status changes, notes and CSV export.
