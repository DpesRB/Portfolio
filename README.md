# Portfolio

Portfolio of Dipesh Ranabhat, built with [Astro](https://astro.build).

    npm install
    npm run dev      # preview at http://localhost:4321
    npm run build    # writes the finished site to dist/

## Changing content

- **Projects:** one file per project in `src/content/projects`. Copy an existing one to add a project. Photos go in `src/assets`, and `order` sets the position.
- **Skills, jobs, education, certificates, links:** `src/data/site.ts`
- **Certificate scans:** put them in `public/certificates`, then set `file` in `src/data/site.ts`
- **CV:** replace `public/Dipesh-Ranabhat-CV.pdf`. Leave out the passport number, since anyone can download it.
