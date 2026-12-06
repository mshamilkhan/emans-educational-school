# Emans Educational System: Website

React + Vite website for Emans Educational System, Daska Road (Motra & Alo Mahar), Sialkot.

## Run it

```bash
npm install
npm run dev      # local development at http://localhost:5173
npm run build    # production build in /dist: upload this folder to any web host
```

## Edit content
Everything (contacts, fee, classes, calendar, notices, timetables, FAQs, photos) lives in
`src/data/school.js`. Phone and WhatsApp numbers are still placeholders (`+92 3XX XXXXXXX`).

## Enquiry emails
The admission form and contact form send every enquiry to **mskeditors@gmail.com** using
FormSubmit (formsubmit.co, free, no server needed).

**One-time step:** after the site is live, submit the form once yourself. FormSubmit emails
mskeditors@gmail.com an "Activate form" link. Click it, and from then on every enquiry
arrives as a tidy table. If sending ever fails, visitors are offered an "email instead" button.

## Photos & logo
Optimised WebP photos (800px and 1400px versions) and logo files are in `public/images/`.
To add a photo: export `name-800.webp` and `name-1400.webp`, then add `{ img: 'name', caption: '...' }`
to `gallery` in `src/data/school.js`.

## Local SEO
`index.html` contains the page title, description, keywords and School structured data
(schema.org) targeting Motra, Alo Mahar and Daska Road. For best results, also:
- Create / claim a **Google Business Profile** for the school with the exact address and map pin.
- Use the same name and address on Facebook and Instagram.
- Once you have a domain, add a `<link rel="canonical">` and submit the site in Google Search Console.

## Tools
- Parents: fee calculator, class finder, result calculator, timetable, attendance check
- Teachers: class result sheet (%, grades, positions, copy for Excel/WhatsApp), daily attendance register, timetable

## Automatic deploy to Hostinger (GitHub Actions)
`.github/workflows/deploy.yml` builds the site and uploads it to Hostinger on every push to `main`.

One-time setup:
1. Push this folder to a GitHub repository (branch `main`).
2. In Hostinger hPanel → **Files → FTP Accounts**, note the FTP host, username and password.
3. In GitHub → repo **Settings → Secrets and variables → Actions**, add secrets
   `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`.
4. Push any change, or run it from the **Actions** tab. A green tick means the site is live.

If files land in the wrong folder, edit `server-dir` in the workflow (`./public_html/` or `./`).
