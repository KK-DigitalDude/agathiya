# Sri Agathiya Siva Nadi — website

Static React + Vite site (English / Tamil / Telugu / Kannada / Hindi). No backend or database:
the contact forms hand the message to WhatsApp.

```
npm run install:all   # once
npm run dev           # http://localhost:5173
npm run build         # output: frontend/dist
```

## Deploy on cPanel
1. `npm run build`, then archive the *contents* of `frontend/dist` (it includes `.htaccess`).
2. cPanel → File Manager → `public_html` → Upload the `.tar.gz` → Extract there, delete the archive.
3. File Manager → Settings → show hidden files, confirm `.htaccess` exists (needed for page links on refresh).
4. Enable AutoSSL (SSL/TLS Status).
5. Edit `sitemap.xml` and `robots.txt` to use your real domain, then submit the sitemap in Google Search Console.
