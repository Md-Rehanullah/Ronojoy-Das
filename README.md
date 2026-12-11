# Ronojoy Das — Portfolio

Next.js App Router portfolio for Ronojoy Das, an independent graphic designer and photographer. The experience is built around the actual poster, campaign and identity assets from his published Canva portfolio, with an external link to his separate photography portfolio.

## Run locally

Requirements: Node.js 20.9 or later and npm.

1. Install dependencies with `npm install`.
2. Start the local preview with `npm run dev`.
3. Open `http://localhost:3000`.

Artwork and portfolio content are local files and static data. The enquiry form creates an email draft addressed to Ronojoy so the sender can review and send it from their mail app.

## Content and image mapping

The original Canva page’s headings were matched to its embedded image placements before selecting the local artwork. See `content/work-map.md` for the title-to-image map. Source asset filenames and the full published asset manifest remain in the sibling `Portfolio Assets` folder.

The image cards use local copies in `public/artwork`. The actual portrait is used in the About section. The photography gallery remains linked to Ronojoy’s separate photo portfolio; the Canva page does not contain a verified set of photograph titles or camera metadata to re-label here.

## Main interactions

- R3F gallery stage with lower-motion and mobile fallbacks.
- GSAP pinned horizontal gallery and Lenis smooth scrolling.
- Responsive, filterable artwork grid and modal detail view.
- Approximate room-wall framing preview and print enquiry drawer.
- Palette comparison slider on the Regalia poster.
- Email draft enquiry flow; the contact form does not store submissions in a database.

## Supabase portfolio uploads

The GitHub Pages HTML portfolio can load its artwork catalogue from Supabase and includes an owner workroom at `/admin.html`. Follow [`supabase/README.md`](supabase/README.md) to create the table and Storage policies, create Ronojoy’s owner login, and import the existing 34 category-organized images. The publishable key is in `portfolio-config.js`; never add a Supabase secret/service-role key to public site files.
