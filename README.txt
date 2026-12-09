# Bytenex Invoice Portal – GitHub Pages demo

## Files
- `index.html`: main landing/dashboard page
- `login.html`: demo admin login
- `admin.html`: invoice form and PDF export
- `customer.html`: local invoice lookup
- `app.js`: demo session check
- `css/style.css`: shared styles

## Deploy
Upload all files/folders to the root of the `Bytenex-Invoice-Portal` repository. In GitHub: Settings → Pages → Deploy from a branch → `main` → `/ (root)`.

## Important security and data limitations
This is a static, browser-only demonstration. The admin credentials are embedded in `app.js` and are visible to anyone who can view the website source. The JavaScript login gate can be bypassed and is NOT secure authentication. Do not use it to protect confidential invoices or sensitive customer information.

Invoice records are stored in the browser's `localStorage` only. They do not sync between devices or users, and clearing browser data can remove them. The customer page is not a secure customer-specific portal. The PDF library is loaded from a CDN, so an internet connection is needed for PDF export.

Before issuing real GST invoices, verify GSTIN, place of supply, tax treatment, invoice numbering, company details and statutory requirements. The sample tax split uses matching state names as a simple same-state/different-state heuristic; it is not a GST compliance engine.
