# Supabase portfolio setup

The site reads published portfolio records from Supabase and serves images from the public `portfolio-artwork` bucket. The browser key in `portfolio-config.js` is a publishable key; do not add a Supabase secret/service-role key to the website.

## One-time project setup

1. Open the Supabase project SQL Editor and run all of `setup.sql`.
2. In **Authentication → Users**, create `mdrehanullah99@gmail.com` and/or `design.jpeg01@gmail.com` and set each password privately. The SQL policies only allow those authenticated emails to add, edit, or remove portfolio content.
3. Publish the portfolio files to GitHub Pages. The upload page will be at `/admin.html` on the site.
4. Sign in at `/admin.html`, select the local `Assets` folder, and run **Import existing 34 images**. The importer matches each image to the category, title, client, and caption in `asset-map.json`.
5. For future work, use **Add a new image** on the workroom page and choose its category. It appears in that portfolio section on the next page load.

The local `Assets` folder is not watched or synchronized by the website. New files must be uploaded through the workroom (or uploaded and catalogued through another authorized process).

The portfolio uses public image URLs, so uploaded portfolio art is public to anyone who has its URL. Upload and catalogue changes are restricted by RLS policies to the owner account.
