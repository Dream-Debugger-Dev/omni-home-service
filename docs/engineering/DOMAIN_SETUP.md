# Custom Domain Setup — Pending Purchase

The final domain is not selected or purchased yet.

After purchase:
1. Add the exact domain in repository **Settings → Pages → Custom domain**.
2. Configure the DNS records shown by GitHub's current Pages documentation at the registrar.
3. Allow DNS propagation and verify the domain in GitHub.
4. Enable **Enforce HTTPS** after certificate provisioning.
5. Set `website` in `src/config/business.ts` to the domain (for example `https://example.com/`) and push. The build regenerates the canonical URL, sitemap.xml, robots.txt, social preview URLs and structured data from it. Do this in the same session as step 1, so canonical tags never point at the old address for long.
6. Deployments through GitHub Actions do not need a CNAME file; the custom domain setting is stored by GitHub. Add one only if the Pages configuration changes.
7. Confirm that https://dream-debugger-dev.github.io/omni-home-service/ now redirects to the domain (GitHub does this automatically), then add the domain as a new property in Google Search Console and submit its sitemap.

Do not guess DNS values or commit a placeholder CNAME.
