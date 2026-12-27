# One Day One Hope

One Day One Hope is a volunteer-led initiative in Bangladesh. Its website introduces five community programs, shares recognition and stories, and helps prospective volunteers prepare an introduction.

## Programs

- **Community charity** — organizing food distribution and local support.
- **Street children’s education** — supporting learning opportunities for children living or working on the streets.
- **Animal welfare** — organizing day-long vaccination drives for stray dogs.
- **Cox’s Bazar restoration** — bringing volunteers together for beach cleanups.
- **School mentorship** — leading “Why Should We Volunteer?” sessions for high school students.

## Features

- Explore program details through an animated homepage carousel and interactive program cards.
- Browse the gallery in a lightbox, watch a short silent video, and read program stories.
- Review five certificate and award titles in the Recognition section.
- Estimate a meal budget using visitor-entered costs in Bangladeshi taka (BDT).
- Prepare and copy a volunteer introduction, then use **The person behind** to visit [Sanjid Sabab Mahi’s portfolio](https://sanjid-sabab-mahi-portfolio-f91065.netlify.app/).
- Switch between light and dark themes. The browser remembers the preference on the same device.

**Registration and privacy:** The form prepares text locally. Visitors must share it themselves. The site does not submit registrations, store volunteer details on a server, or collect payments.

## Technologies

| Purpose                        | Tools                                        |
| ------------------------------ | -------------------------------------------- |
| Components and type checking   | React 19, TypeScript 5.9                     |
| Styling and icons              | Tailwind CSS 4, Lucide React                 |
| Transitions and scroll effects | Framer Motion 12, GSAP 3 with ScrollTrigger  |
| Local fonts                    | Manrope and Plus Jakarta Sans via Fontsource |
| Development and build          | Node.js 24, pnpm 11.25.0, Vite 7             |
| Formatting                     | Prettier 3                                   |

## Installation

1. Install [Node.js 24](https://nodejs.org/). If you do not already have the project’s pnpm version, install it with npm.

   ```sh
   npm install --global pnpm@11.25.0
   ```

2. Clone the repository or extract the source ZIP. Open a terminal in the folder containing `package.json` and `pnpm-lock.yaml`.

3. Check the versions and install the locked dependencies.

   ```sh
   node --version
   pnpm --version
   pnpm install --frozen-lockfile
   ```

4. Start the development server.

   ```sh
   pnpm dev
   ```

   Open the local URL printed by Vite, usually <http://localhost:5173>. Stop the server with Ctrl+C.

The current site requires no API keys, database, or environment file.

## Editing the website

| File or directory                | What to change                                                                      |
| -------------------------------- | ----------------------------------------------------------------------------------- |
| `src/app.tsx`                    | Section order and page composition                                                  |
| `src/data.ts`                    | Navigation, portfolio URL, slides, programs, program awards, news, and meal options |
| `src/components/Recognition.tsx` | Organization-wide award and recognition layout                                      |
| `src/components/Contact.tsx`     | Volunteer introduction and clipboard behavior                                       |
| `src/components/Planner.tsx`     | Meal budget calculation                                                             |
| `src/assets/`                    | Program images and story video                                                      |
| `public/`                        | Logo and other static files                                                         |
| `src/style.css`                  | Layout, responsive styling, and theme colors                                        |

The gallery draws from the program data. After changing a program image, check both its card and its gallery preview.

**Before publishing:** The current images and video use AI-generated illustrations. Keep them labeled or replace them with authorized event media. Confirm program descriptions and award titles with the organizer. The Recognition section lists titles only. Review any certificate scans for private information before adding them.

## Build and deployment

```sh
pnpm build
pnpm preview
```

The build runs TypeScript checks before Vite creates the static files in `dist/`. Open the preview URL printed in the terminal to inspect the production build. Rebuild after making changes.

For Netlify, select Node.js 24, set the build command to `pnpm build`, and set the publish directory to `dist`. For a manual deployment, upload the freshly built `dist/` folder.

## Contributing

1. Fork the repository if needed, clone your working copy, and follow the installation steps.
2. Create a focused branch, for example `git switch -c feature/gallery-captions`.
3. Keep reusable content in `src/data.ts` and create new React arrow function components in `src/components/`.
4. Format changed files and run the production build. For example, after editing the gallery, run the following commands.

   ```sh
   pnpm exec prettier --write src/components/Gallery.tsx
   pnpm build
   pnpm preview
   ```

5. Check mobile and desktop layouts in both themes. Test keyboard navigation, dialog dismissal, and any affected links or forms. For planner changes, verify the total against a hand-calculated example.
6. Commit the relevant source files and push your branch. Exclude `node_modules/`, `dist/`, and `.env`.
7. Open a pull request describing the change, how you tested it, and any remaining limitations. Include screenshots for visual changes.

The project currently has no automated test script. Include manual checks in your pull request.
