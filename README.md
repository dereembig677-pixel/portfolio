# Paco's portfolio — simple guide

A one-column "link in bio" page: profile, quick links, a featured offer card, reels/AI tabs, and Telegram buttons.

| File | What it is |
|---|---|
| `index.html` | **All the text and links.** The only file you normally edit (look for ✏️). |
| `styles.css` | How it looks. Colours are in the ✏️ palette block at the top. |
| `script.js` | Tabs, fade-ins and the video player. No need to touch. |
| `videos/` | The reels, the AI video, the intro video, and their covers (`.jpg`). |
| `images/avatar.jpg` | The round profile photo. Replace it with the same name to change it. |
| `fonts/` | The Persian font. Don't touch. |

## Replacing or adding a reel
1. Shrink the video first: 720 px wide, ideally under 10 MB. Cloudflare refuses any single file over 25 MB.
2. Upload it into `videos` (for example `reel-7.mp4`) with a cover picture (`reel-7.jpg`).
3. In `index.html`, copy one `<a class="reel" …>` line inside the reels panel and change the file names, the title (`<b>`) and the description (`<small>`).

## Telegram
Every Telegram button points to `https://t.me/ipxwill`.
