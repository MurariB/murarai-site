# AI Engineering with Murari website

The site for **AI Engineering with Murari** ([aiwithmurari.com](https://aiwithmurari.com)), built with [Astro](https://astro.build). The whole site builds to static HTML, so it hosts free on Cloudflare Pages.

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # builds the site into dist/
```

The first `npm install` creates `package-lock.json`. Commit it.

## First things to edit

1. **`src/config.ts`:** your YouTube, LinkedIn and GitHub links, and your newsletter form URL (see below).
2. **`src/pages/about.astro`:** your story, and replace `[YOUR PHOTO]` with an `<img>` (put the image in `public/`).
3. **`src/data/videos.ts`:** add each video's YouTube ID once it's live (the part after `v=` in the URL). Cards show "Coming soon" until then.

## Adding a new video

When a video is live on YouTube, copy its ID (the part after `v=` in the link, for example `dQw4w9WgXcQ`):

1. In `src/data/videos.ts`, add the video (or set `youtubeId` on an existing one). Its card then shows the embedded video.
2. In `src/data/series.ts`, set `youtubeId` and `live: true` on the matching episode. Its title then links to YouTube.

The first video in `videos.ts` is the "Latest episode" on the home page, so add new videos at the top.

## Connecting the newsletter

Create a free account with a newsletter provider (Beehiiv, Kit/ConvertKit, Buttondown or similar). Find its **embed form** and copy the form's `action` URL into `NEWSLETTER.formAction` in `src/config.ts`. If the provider expects a field name other than `email`, change `NEWSLETTER.emailField` too. Until a URL is set, the signup boxes show "opening soon" instead of a broken form.

## Deploy to Cloudflare Pages on aiwithmurari.com

1. Push this folder to a new GitHub repository.
2. In the Cloudflare dashboard, go to **Workers & Pages › Create › Pages › Connect to Git** and pick the repository.
3. Build settings: framework preset **Astro**, build command `npm run build`, output directory `dist`.
4. Deploy. You get a `*.pages.dev` address to check the site.
5. In the project, open **Custom domains › Set up a custom domain** and enter `aiwithmurari.com`. Because you bought the domain on Cloudflare, the DNS record is added for you, and HTTPS is set up automatically.

Every push to the main branch then redeploys the site.

Cloudflare's menu names change from time to time; if a step doesn't match, search the Cloudflare docs for "Deploy an Astro site".

## Project layout

```
src/
  config.ts              site name, links, newsletter settings
  data/videos.ts         video list
  data/roadmaps.ts       student and professional roadmaps
  components/            header, footer, cards, signup form, logo
  layouts/BaseLayout.astro
  pages/                 home, AI concepts, series, videos, roadmaps, resources, about, newsletter, 404
  styles/global.css      all styling and brand colours
public/favicon.svg
```

## Student and professional subscribers

The signup form asks "I am a: Student / Working professional" and sends the answer with the email, in the field named by `NEWSLETTER.audienceField` (`audience` by default) with the values in `NEWSLETTER.audienceValues`.

Set up your provider so it stores that answer, then send each email to the right group:

- **Kit (ConvertKit):** create a custom field called `audience`, set `audienceField` to `fields[audience]`, then create two segments filtered on that field.
- **Beehiiv:** create a custom field `audience` (Audience › Custom fields) and match the field name your embed form expects; then create two segments filtered on it.
- **Other providers:** use their custom field or tag name for `audienceField`.

Keep it as **one list with two segments**, not two newsletters, so your total subscriber count stays together for sponsors.


## Series pages

Every series and its episodes live in `src/data/series.ts`. When an episode is on YouTube, set `live: true` and add its `youtubeId`. The home page stack links to the series pages.

## Your photo

Put your photo in `public/` (for example `public/murari.jpg`) and your photo is already in `public/murari.jpg` and used on the home and About pages. Replace that file to change it.
