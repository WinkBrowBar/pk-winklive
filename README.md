# Wink Brow Bar — Islamabad (Pakistan subdomain)

One page with three forms: VIP Access, Careers and Collaborations. Every submission goes to Google Sheets.

## 1. Google Sheet + Apps Script
1. Create a Google Sheet, then open **Extensions → Apps Script**. Paste `apps-script/Code.gs` into it.
2. Create a Drive folder for CVs and put its ID in `CV_FOLDER_ID`. Optionally, set `NOTIFY_EMAIL`.
3. Go to **Deploy → New deployment → Web app**. Set Execute as **Me** and access to **Anyone**. Approve the permissions.
4. Copy the `/exec` URL.

The script creates its tabs on the first submission: **VIP List**, **Careers** and **Collaborations**. Each tab gets a header row.
After you edit the script, go to **Manage deployments → Edit → Version: New version**. The URL stays the same.

## 2. Run
```bash
cp .env.example .env      # paste the /exec URL
npm install
npm run dev
npm run build             # output: dist/
```

## 3. Subdomain (e.g. `pk.winkbrowbar.com`)
- **Vercel or Netlify:** import the repo and add `VITE_SHEETS_URL` as an env var. The build command is `npm run build` and the output folder is `dist`. Then add the domain `pk.winkbrowbar.com`.
- **DNS:** add `CNAME pk → cname.vercel-dns.com` (Netlify uses `<site>.netlify.app` instead).
- Point the poster's QR code at `https://pk.winkbrowbar.com`.

## Edit content
- Form fields and options: `src/data/forms.js`. If you add or rename a field, update `FORMS` in `Code.gs` to match.
- Logo: `public/logo.png`. Press logos: `public/press/` (file names are listed in `Footer.jsx`).

## Deep links
`#vip`, `#careers` and `#collab` scroll to that section and open the matching tab. Use them in the QR code, Instagram bio or ads.
