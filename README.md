# Yaqin

Rent what you need for a weekend from someone nearby. Coursework project (Next.js, Uzbek interface).

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## How it stores things

There is no database. Everything is in two places:

- `data/db.json`: users, items, rental requests and reviews.
- `public/items/`: item pictures. Each item's `images` list in `db.json` points at files here, for example `"/items/tent.jpg"`. The 12 sample items use drawn pictures named `sample-*.svg`; to use a real photo, put it in this folder and change the path in `db.json`. An item with no picture shows `placeholder.svg`.

Other pictures you can add:

- `public/images/hero.jpg`: the big photo on the home page (a gradient is shown without it).
- `public/images/why-1.jpg`, `why-2.jpg`, `why-3.jpg`: the round pictures in the "Nega aynan Yaqin?" cards.

Contact details for the footer and contact page are in `CONTACT` in `src/lib/constants.ts`.

## Accounts, posting and requests

- Sign-up, login, posting an item and rental requests all work when you run the site on your own computer with `npm run dev`. Each of them writes to `data/db.json` (and pictures to `public/items/`).
- Passwords are stored hashed, never as plain text.
- Because accounts end up in `data/db.json`, anyone who can read the repository can read the emails and phone numbers in it. Keep the GitHub repository private.

## On Vercel

Vercel can read the files but cannot change them. On the deployed site:

- Browsing, search, item pages and login work.
- Sign-up, posting an item and rental requests show a "cannot save" message.

To change what the live site shows: make the change on your computer (sign up, post items), commit `data/db.json` and `public/items/`, and push.

Vercel needs one environment variable, `SESSION_SECRET`: any long random text. It signs the login cookie. Generate one with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Where things are

- `src/app/page.tsx`: home page; its sections are in `src/components/landing/`.
- `src/app/search/page.tsx`: browse page.
- `src/app/listings/`: item page and the "new item" form.
- `src/app/my/page.tsx`: my items and rental requests.
- `src/app/actions.ts`: everything that saves data (sign-up, login, posting, requests).
- `src/lib/db.ts`: reading and writing `data/db.json`.
- `src/lib/auth.ts`: password hashing and the login cookie.
