# 888JunkGuys Website

This is a Vercel-ready Next.js site for 888JunkGuys.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Deploy to Vercel

1. Create a new GitHub repository.
2. Upload all of these files to the repo.
3. In Vercel, click **Add New Project**.
4. Import the GitHub repo.
5. Click **Deploy**.
6. After deployment, go to **Project > Settings > Domains**.
7. Add `888junkguys.com` and `www.888junkguys.com`.
8. Copy the DNS records Vercel gives you into the place where you bought the domain.

## Edit contact info

Open `app/page.js` and replace the email or service text there.

## Add logo

Put your logo file in `public/` and then reference it inside `app/page.js`.
