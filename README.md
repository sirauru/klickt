<div align="center">

# Klickt | Link in Bio Builder

One link for everything you build. Pick a template, edit beside a live preview, and publish a mini website with projects, videos, socials, and files.

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-149eca?style=flat-square&logo=react&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-f7df1e?style=flat-square&logo=javascript&logoColor=black)
![Supabase](https://img.shields.io/badge/Supabase-3ecf8e?style=flat-square&logo=supabase&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

[![Live](https://img.shields.io/badge/Live-klickt.go--live.me-22d3ee?style=for-the-badge&logo=vercel&logoColor=white)](https://klickt.go-live.me)

</div>

---

![Landing page](docs/landing.png)

## What it is

A link in bio website builder. Projects, videos, socials, and files go into a single page with its own link at `klickt.go-live.me/yourname`. A page is a list of blocks, so it can be rearranged or trimmed at any time. Free to start, and no coding is needed.

![Editor with live preview](docs/editor.png)

## How it works

| Step | What happens |
| --- | --- |
| 1. Pick | Choose a template or start blank. Template blocks are sample content, ready to overwrite |
| 2. Edit | Add blocks, drag to reorder, and switch the theme. The preview updates while typing, in desktop or mobile view |
| 3. Publish | One click saves the page, goes live, and copies the link |

## Templates

Five ready-made pages, each with its own theme and sample content. A blank start is also available.

| Template | Theme | Made for |
| --- | --- | --- |
| Developer | Minimal | Projects, skills, and where to find the person |
| Streamer | Dark | Live links, schedule, setup, and community |
| Creator | Pink | Videos, platforms, and brand inquiries |
| Resume | Blue | Job seekers in any field: experience, education, certificates, and a PDF resume |
| Freelancer | Green | Services, process, and a way to book |

## Blocks

| Block | Purpose |
| --- | --- |
| Link | One button to anywhere. Title and icon come from the address |
| Socials | A list of profiles. Brand icons are picked from each address |
| Project | Thumbnail, tags, year, and a button that reads View code, Watch demo, or View design based on the link |
| Text | A short bio or pitch |
| YouTube | Paste a link. Title and channel fill in, and the video plays on the page |
| Image | Upload once. Resized and compressed in the browser before saving |
| List | Label and detail rows for schedules, rates, gear, or education |
| Skills | Chips for tools, games, or topics |
| File | A PDF, such as a resume, that opens in a new tab |

Up to 30 blocks per page. Consecutive Project blocks share one Selected Work heading.

## Themes

| Theme | Look |
| --- | --- |
| Minimal | Clean white |
| Dark | Midnight |
| Bold | Pop yellow |
| Blue | Calm blue |
| Purple | Soft violet |
| Pink | Warm pink |
| Red | Bright red |
| Green | Fresh green |

## Features

**Editor**

- Live preview in desktop and mobile view, with the desktop view scaled down on small screens
- Drag and drop reorder with mouse, pen, or touch, and with the arrow keys
- Auto-save shortly after typing stops, with no save button
- Profile photo, bio, status, location, and a Get in touch button
- Custom username with a live link preview
- Resizable sidebar on large screens, also by keyboard
- Searchable icon picker with 70+ brand and line icons in 6 groups
- Sample blocks marked in the list, and hidden on the live page until edited
- Confirmation before anything destructive, such as deleting a block or swapping a template
- Warning before publishing a page that still has sample blocks
- YouTube title and channel filled in from the link, with no API key

**Published page**

- Opens fast and works without an account
- Email button with Gmail, Outlook, default mail app, and copy options, so phones with no mail app are covered
- Video loads as a thumbnail and the player starts only on play
- Empty blocks are left out, so placeholder content never goes public
- Unpublish at any time. The page shows Page not found, and the content stays saved
- Report link in the footer

**Accounts**

- Sign in with email or Google
- Email confirmation supported
- Account deletion from the account menu. The page and all uploaded files go with it

## Routes

| Route | What it does |
| --- | --- |
| `/` | Landing page with template previews and FAQ |
| `/signup`, `/login` | Email and Google sign-in |
| `/dashboard` | Editor with live preview. Needs an account |
| `/[username]` | Public page of a published profile |
| `/[username]/opengraph-image` | Share image built from the page theme, name, bio, and first links |
| `/files/[path]` | Uploaded PDFs, served inline from storage |
| `/api/youtube` | Video title and channel through YouTube oEmbed. Signed-in users only |
| `/auth/callback` | Finishes Google sign-in and email confirmation |
| `/privacy`, `/terms`, `/support` | Legal and help pages |
| `/sitemap.xml` | Homepage, legal pages, and every published page |
| `/robots.txt` | Crawler rules, with the dashboard, API, auth, and files blocked |

Signed-in visitors skip `/`, `/login`, and `/signup` and go straight to the dashboard.

## Limits

| Limit | Value |
| --- | --- |
| Blocks per page | 30 |
| Links in a Socials block | 15 |
| Rows in a List block | 20 |
| Username | 3 to 30 characters: lowercase letters, numbers, and dashes |
| Display name | 80 characters |
| Bio | 120 characters |
| Status | 40 characters |
| Location | 60 characters |
| Get in touch link | 200 characters |
| Block text | 4,000 characters |
| Images | PNG, JPG, or WebP up to 10 MB. Saved as WebP, up to 1280 px wide, avatars cropped square at 512 px |
| PDF files | Up to 5 MB |

Some usernames are reserved for the site, such as `login`, `admin`, and `support`.

## Privacy and safety

- Photos are re-encoded in the browser, which removes EXIF data such as GPS location
- Uploaded PDFs are public to anyone with the file address, and blocked for search crawlers
- PDF uploads are checked by type, size, and file signature, so a renamed file is rejected
- Links allow only `http`, `https`, and `mailto`
- Outside links on public pages open with `noopener`, `noreferrer`, `ugc`, and `nofollow`
- Row Level Security limits every user to their own page, blocks, and files
- Published pages are readable by anyone. Unpublished pages are readable only by the owner
- Account deletion runs through a database function that removes only the signed-in account
- Security headers on every route
- No ads and no third-party analytics

## Search and sharing

- Server-rendered pages with title, description, canonical URL, and Open Graph tags
- A share image for the landing page and for every published page
- Sitemap that reads the database on each request, so new pages appear without a redeploy
- Pages with no bio and no blocks are set to `noindex`
- Structured data: `WebSite`, `Organization`, `FAQPage`, and `ProfilePage`

## Built with

| Area | Tools |
| --- | --- |
| Framework | Next.js (App Router), React |
| Language | JavaScript |
| Styling | Plain CSS, one file per component |
| Auth, database, storage | Supabase |
| Icons | simple-icons, plus line icons drawn in SVG |
| Fonts | Inter and Plus Jakarta Sans through `next/font` |
| Hosting | Vercel |

## Getting started

Requirements: Node.js 20 or newer, npm, and a free [Supabase](https://supabase.com) project.

```bash
git clone https://github.com/sirauru/Klickt.git
cd klickt
npm install
```

Copy `.env.example` to `.env.local` and fill in the keys:

```bash
cp .env.example .env.local
```

Set up the database, then start the dev server:

```bash
npm run dev
```

Open http://localhost:3000.

## Supabase setup

1. Create a project and copy the project URL and publishable key into `.env.local`.
2. Open the SQL Editor and run the files in `supabase/` in this order:

| Order | File | Adds |
| --- | --- | --- |
| 1 | `schema.sql` | Profiles, blocks, and Row Level Security |
| 2 | `add_profile_fields.sql` | Status, location, and block links |
| 3 | `update_theme_and_block_constraints.sql` | More themes, List and Skills blocks |
| 4 | `add_block_images.sql` | Image column and the `block-images` bucket |
| 5 | `add_block_sample_flag.sql` | Sample flag on blocks |
| 6 | `add_profile_avatar.sql` | Profile photo |
| 7 | `add_profile_contact.sql` | Get in touch link |
| 8 | `add_profile_template.sql` | Template on the profile |
| 9 | `add_file_block.sql` | File block and the `block-files` bucket |
| 10 | `update_reserved_username_constraint.sql` | Final reserved username list |
| 11 | `add_delete_account.sql` | Account deletion function |

3. Under Authentication, add `http://localhost:3000/auth/callback` and the production URL with `/auth/callback` to the redirect URLs.
4. Optional: turn on the Google provider for Continue with Google.

## Environment variables

| Name | Mark | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Required | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Required | Supabase publishable key |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public site URL with `https://`. Used for canonical, Open Graph, sitemap, and robots. Falls back to the Vercel production domain, then localhost |
| `GOOGLE_SITE_VERIFICATION` | Optional | Token for Google Search Console |

On Vercel, add the same variables under Project Settings, Environment Variables, then redeploy.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |

<details>
<summary><strong>Project structure</strong></summary>

```
docs/                     Screenshots used in this README
public/                   Static assets
src/
  app/
    [username]/           Public page and its share image
    api/youtube/          Video title lookup
    auth/callback/        Sign-in and confirmation return
    dashboard/            Editor route
    login/, signup/       Auth routes
    privacy/, terms/      Legal pages
    support/              Help and report page
    layout.jsx            Fonts and base metadata
    page.jsx              Landing page and structured data
    opengraph-image.jsx   Landing share image
    robots.js             Crawler rules
    sitemap.js            Sitemap
  components/
    auth/                 Form, fields, password checklist, Google button
    editor/               Sidebar, block editors, previews, pickers, dialogs
    landing/              Landing sections and template showcase
    legal/                Shared layout for legal pages
    public/               Public page layout
    seo/                  JSON-LD script
    ui/                   Icons, email menu, confirm dialog
  data/
    brandIcons.js         Brand and line icon list
    landingData.js        Landing copy, steps, FAQ
    legalData.js          Privacy, terms, support text
    siteData.js           Site info, themes, block settings
    templates.js          Template blocks
  lib/
    supabase/             Browser, server, public, and session clients
    pageApi.js            Load and save pages
    blockState.js         Empty and sample block rules
    imageApi.js           Resize and upload images
    fileApi.js            Validate and upload PDFs
    accountApi.js         Account deletion
    parseLinks.js         Socials row parsing
    parseList.js          List row parsing
    safeUrl.js            Link and contact validation
    youtube.js            Video id from a link
  proxy.js                Session refresh and route guard
supabase/                 SQL files for the database
```

</details>