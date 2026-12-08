# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Dev Lochan website

Public content lives in `src/content/site.ts`. Shared editorial elements are in `src/components/site/`; colors, typography and layout rules live in `src/styles.css`. Uploaded photographs are referenced through `src/content/photos.ts` and CDN asset pointers in `src/assets/`. The reviewed public CV is generated from `src/content/public-cv.json` using `scripts/generate-public-cv.py` (Python with ReportLab). Its downloadable asset pointer is in `src/assets/`.

### Production and independent static hosting

Run `bun install`, then **`bun run build:static` inside the Lovable sandbox**. All 13 public pages are explicitly prerendered (Writing stays hidden). This command downloads each CDN asset to its matching URL path inside `dist/client/`, including photos and the public CV. It fails if any media is missing or its size differs from the pointer. For external CI, run the asset export step here first and transfer the complete output; the scoped asset CLI is available in the sandbox, not a dependency of your public website. Upload the **contents of `dist/client/`** to the Hostinger domain's public web directory (typically `public_html`), keeping the directory structure. The export contains real media files at `__l5e/assets-v1/<asset-id>/<filename>` paths, so Hostinger can serve them without a Lovable proxy. `bun run build` alone creates the platform build; use `build:static` for the independent export. No Node process, database or paid API is required to serve this output. The host must serve directory `index.html` files. Do not upload `dist/server/`, source files or secrets.

For unknown routes on Apache hosting, use your host's custom error-page setting, or an `.htaccess` with `ErrorDocument 404 /404.html`. A standalone `404.html` is included. Test direct visits and page reloads on deeper URLs after uploading. Hostinger upload, DNS, TLS and devlochan.com domain ownership have not been exercised from this project.

Keep the explicit page list in `vite.config.ts` and `public/sitemap.xml` aligned when adding public pages. Router trailing slashes are preserved so directory-style static URLs and prerender requests do not enter normalization loops.

### Before publication

Review the source notes in `.lovable/reviews/content-review.md`, including SafeStride's Founder / Co-Founder wording and the drafted first-person narrative. Add approved publication/presentation details when available. The user approved a reviewed public CV that omits disputed claims and conflicting dates. Writing intentionally contains no invented articles. Connect the project to GitHub through Lovable's GitHub connection setting if repository synchronization is desired; external connection status has not been verified.
