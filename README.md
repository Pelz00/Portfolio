# Pelz404 portfolio

Next.js 15 + TypeScript + Tailwind CSS 4. One page, with a contact API route that sends through Brevo.

    npm install
    cp .env.example .env.local   # add your Brevo API key and verified sender
    npm run dev                  # http://localhost:3000

Edit text and projects in `lib/data.ts`; hero and About copy are in `app/page.tsx`.

Deploy: push to GitHub, import into Vercel, and add the two environment variables.
