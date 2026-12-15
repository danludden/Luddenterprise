# Luddenterprise website

A lightweight, responsive static website built with plain HTML and CSS.

## Pages
- `index.html` — landing page
- `about.html` — company introduction
- `services.html` — areas of focus
- `contact.html` — contact information placeholder
- `styles.css` — shared responsive styling

## Preview locally
Open `index.html` in a browser.

## Deploy with Cloudflare Pages
1. In Cloudflare, open **Workers & Pages** and create a Pages project.
2. Connect the GitHub repository `danludden/Luddenterprise`.
3. Select the `main` production branch.
4. Choose **None** as the framework preset (static HTML).
5. Leave the build command blank.
6. Set the build output directory to `/` (the repository root).
7. Save and deploy.

Future commits to `main` will trigger a new deployment.

## Before publishing
Replace the generic company copy and the contact placeholders with approved business details. The contact page is informational only; it does not yet submit a form.