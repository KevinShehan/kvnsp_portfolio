# Kevin Shehan | React portfolio

The site uses React, Vite and Three.js. All fonts, textures and fallback views are served locally.

## Run locally

Use Node.js 22.12 or newer, then run the following commands in the project folder.

```sh
npm ci
npm run dev
```

Run `npm run build` to write the production site to `dist/`. Use `npm run preview` to serve that build. There is no server-side database.

## Upload the included production build

For a domain or subdomain that points to a dedicated empty folder in cPanel, copy the **contents** of `dist/` to that folder. The folder should contain `index.html`, `assets/`, `videos/`, `marks/`, `spin/` and the remaining public files. This build uses root-relative URLs. Keep the source outside the public folder. To apply later source edits, run `npm test` and `npm run build`, then upload the refreshed output.

## Portfolio controls

- The startup animation is drawn with SVG and CSS in `index.html`. The timing, early exit and portrait loading are in `src/Identity.jsx`. Tap, scroll or press a key to skip. It does not wait for the 3D renderer or gallery.
- The scroll ring and WhatsApp button share a fixed corner in `src/PageControls.jsx`. The progress uses the current document height. The up arrow also restores keyboard focus to the introduction.
- Mobile layouts are the default in `src/responsive.css`. The YouTube grid grows to two columns at 640px and three at 960px. The menu expands to a full navigation bar at 960px.
- The workstation's lightbulb toggles violet and ice-blue lighting. The WebGL shader changes the main light direction and tint. On the image fallback, CSS switches the tint. The default workstation render is violet.

## YouTube thumbnails

The gallery is a handpicked set of six lessons from [@KevinS_Techn](https://www.youtube.com/@KevinS_Techn/videos). Each cover is a local copy from the corresponding YouTube video. The site makes no background YouTube requests. New uploads do not appear automatically.

To feature a different lesson, edit `lessons` in `src/profile.js`. Use the video ID after `watch?v=`, a short title, a topic and a duration. Save its 16:9 YouTube thumbnail from `https://i.ytimg.com/vi/VIDEO_ID/maxresdefault.jpg` as `public/videos/VIDEO_ID.jpg` using the same ID in both places. Remove unused covers and rebuild. The link opens the original watch page.

## Content

- Edit the skill descriptions and project narratives in `src/main.jsx`. The project windows illustrate the workflows using sample data.
- Edit `src/profile.js` to change the WhatsApp number, direct channel link, typewriter roles, tools and approved testimonials. Use the full international number with digits only.
- The homepage uses `public/kevin-shehan.webp`. The circular frame crops the visible photo in CSS. The original WebP, including the vehicle, remains downloadable from the website.
- The light/dark switch stores the choice in the browser. Direct links into a section skip the opening animation. Reduced motion disables the animation and keeps the first title visible.
- Visitors can compose a testimonial, optionally grant permission to publish, and review the draft in WhatsApp. Each message goes to Kevin only when the visitor sends it. To publish an approved entry, add an object with `name`, `role` and `quote` to the `testimonials` array in `src/profile.js`, then rebuild. The carousel appears automatically.
- Brand marks are local SVGs from Simple Icons 13.21.0. See `public/marks/LICENSE.md` for license details.
- The header links to `public/Kevin-Shehan-Resume.pdf`. Replace it with an updated PDF to keep the same download address.

## Workstation

The stack section loads the interactive scene as it approaches the viewport. The workstation geometry and camera are in `src/workstation.js`. The material and two bloom passes are in `src/lighting.js`. The renderer redraws on demand. Visitors can drag, use the keyboard arrow keys and press Home to reset. On devices without WebGL 2, the page uses 48 horizontal views of the same model and loads the extra angles at the first interaction.

The files under `tools/` are optional asset generators. A normal build uses the finished assets in `public/`. Regenerating the monitor art uses Node with `@napi-rs/canvas`. To render the turntable again on Linux with EGL, run `node tools/scene-data.mjs` followed by `python tools/poster.py 0 48` with ModernGL, Pillow and NumPy installed. The résumé generator uses ReportLab and Open Sans.


## Contact page and email delivery

Open /contact.html from the Contact link. Upload the contents of dist/ together to a PHP 8.1+ cPanel domain root with PHP mail() enabled, working outgoing mail and a writable system temporary directory. Verify that contact.php is handled by PHP. Static hosting and Vite preview cannot run the PHP handler. The form offers a mail-app link if sending fails.

The fixed recipient is shperera.official@gmail.com in public/contact.php and src/contact.jsx. The visitor address is used for Reply-To. The server validates fields and limits submissions to one per IP per minute. A successful response means the mail transport accepted the message. Check the inbox and spam folder with a test after deployment. If delivery fails, review the host's email delivery logs and sender settings.
