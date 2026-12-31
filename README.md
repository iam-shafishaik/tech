# SharePoint Tech Notes

A Jekyll-based GitHub Pages starter site for publishing SharePoint Online articles.

## Publish with GitHub Pages

1. Create a GitHub repository for the site and add these files. For a personal site, name it `YOUR-USERNAME.github.io`; for a project site, any repository name works.
2. If using a project site, set `baseurl` in `_config.yml` to `"/YOUR-REPOSITORY-NAME"`. Leave it empty for a personal site.
3. Push the files to the repository's `main` branch.
4. In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**.
5. Once the workflow completes, GitHub Pages will show the published site URL in the Pages settings and deployment.

## Write an article

Copy `_templates/sharepoint-post-template.md` into `_posts` and name it using the `YYYY-MM-DD-your-article-title.md` format. Replace the front matter and sections with your article, then push the change to `main`. The site rebuilds and deploys automatically.

## Before publishing

GitHub Pages content is public. Use fictional examples and sanitized screenshots. Do not publish credentials, tenant-specific links, customer or employee data, or internal-only material. Check that you have permission to share any content and images.
