<div align="center">
  <img src="./site/logo-navy.png" width="82" alt="Inspire Circle logo">
  <h1>Inspire Circle</h1>
  <p><strong>One profession. Many perspectives. One Circle.</strong></p>
  <p>A welcoming digital space for conversations, learning, and recognition in safety.</p>
  <p>
    <a href="#quick-start">Quick start</a> ·
    <a href="#features">Features</a> ·
    <a href="#supabase-setup">Supabase setup</a>
  </p>
</div>

<p align="center">
  <img src="./assets/website-tour.gif" alt="Public Inspire Circle site tour: animated intro, homepage, events, and podcast pages">
</p>
<p align="center"><sub>A short tour of the public website. Admin screens are not included.</sub></p>

## About

Inspire Circle is a responsive, no-build website for a professional community. It includes a homepage, event listings, a podcast page, and a private owner area for managing site content.

## Features

- **A distinctive, responsive experience** with an animated opening, motion details, and mobile-friendly layouts.
- **Events and podcast pages** backed by Supabase; only published items are shown to visitors.
- **Owner tools** for managing events, podcast episodes, and editable site text.
- **Server-enforced access controls** with row-level security and multi-factor authentication for owner changes.
- **Podcast previews** from YouTube or Vimeo, or uploaded MP4/WebM files up to 50 MB.

## Quick start

There is no build step. With Node.js and npm installed, run this from the project root:

```powershell
npx --yes http-server site -p 4173
```

Open [http://localhost:4173](http://localhost:4173). Stop the server with `Ctrl+C`.

The site reads public data from the Supabase project configured in [`site/config.js`](./site/config.js). Owner sign-in and editing require a configured owner account and authenticator app.

## Supabase setup

To connect your own backend:

1. Create a Supabase project and run [`database/schema_and_security.sql`](./database/schema_and_security.sql) in the SQL Editor.
2. In Authentication settings, disable public sign-ups, configure email/password sign-in, and enable TOTP multi-factor authentication.
3. Create your owner user in Supabase Auth, then add that user to the owner allowlist:

   ```sql
   insert into public.owners (user_id)
   select id
   from auth.users
   where email = 'you@example.com';
   ```

4. Put your project URL and **anon/publishable public key** in [`site/config.js`](./site/config.js). Update the Supabase host in [`site/_headers`](./site/_headers) to match.
5. Deploy the contents of `site/` as a static site. No build command is needed.

The owner area opens from the small circle in the page footer. Sign in with the owner account and complete TOTP enrollment/verification before making changes.

## Security notes

- The browser app contains a Supabase URL and an anon/publishable key by design. This key is public; **never** put a `service_role` key, database password, or other private credential in frontend files.
- Row-level security in the SQL schema limits writes to approved owners with MFA. Keep those policies enabled in your Supabase project.
- Events and episodes are public only when published. Site text is readable by visitors so the website can display it.

## Project layout

| Path | Purpose |
| --- | --- |
| `site/` | Static website, styles, assets, and browser-side Supabase client |
| `site/config.js` | Supabase project URL and public anon key |
| `site/_headers` | Hosting security headers and allowed Supabase origins |
| `database/schema_and_security.sql` | Tables, validation, row-level security, and podcast storage rules |
| `assets/website-tour.gif` | Public-site tour used above |
