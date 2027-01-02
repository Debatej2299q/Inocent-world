# Inocent World 💬

A friendly WhatsApp chatting group where strangers become friends. This repository contains the group's website — a short, playful page that feels like the group chat itself, with a live-playing chat preview, a "pick your vibe" first-message generator, house rules, a noticeboard, and an FAQ you can chat with.

## Files

| File | Purpose |
|---|---|
| `config.js` | **Edit this file only to change links** — the WhatsApp group link and channel link live here, in one place |
| `index.html` | Page structure and content |
| `style.css` | Design, colours, and the light/dark themes |
| `app.js` | Chat animation, vibe picker, FAQ, and theme switch |
| `favicon.svg` | Browser tab icon — a chat bubble with a heart |
| `functions/og-image.js` | Social preview image (1200×630) served at `/og-image` for WhatsApp/X/Facebook link previews |
| `content.json` | Events (with countdown) and the shoutout wall — edit dates/names here |
| `updates.json` | Noticeboard announcements — edit and commit, and the site updates itself |

## Changing the links

Open `config.js`, update `groupLink` and/or `channelLink`, and save. That's it — the links do not exist in any other file, and every join/channel button on the page reads them from `config.js`.

## Theme

The site opens in the **light theme**. Tap the 🌙 button to switch to dark, and ☀️ to switch back.

## Publishing (GitHub Pages)

1. Keep all files in the root of the repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then select `main` and `/(root)`, and save.
4. The site will be live at `https://<your-username>.github.io/<repository-name>/`.

Note: `updates.json` loads on the hosted site. If you open `index.html` directly from your computer, the built-in announcements are shown instead (browsers block local file loading) — everything else works the same.

## House rules

Respect everyone · No hate or bullying · Protect privacy · No spam or scams

Made with ♡ by ALx-Techyy
