# Bpointer Medical

Use Node 22.16+ and npm ci. Run npm run dev at http://localhost:5173 and npm test in another terminal with Google Chrome installed. Run npm run build and serve dist at the domain root with a fallback to index.html for /privacy, /terms and /disclaimer. Use npm run preview to inspect the build. Set TEST_URL to the preview origin to test it.

## Project notes

Language arrays use English, Marathi and Hindi in that order. Inter is self-hosted with Noto Sans Devanagari for Indic text. Browser storage keeps the language and theme choices. System theme follows the device unless the visitor selects Light or Dark.

The introduction uses a responsive WebP portrait and scroll-linked parallax. The six category tiles lead into a searchable catalogue, followed by pharmacy services, credentials, questions and store contact. GSAP and Lenis yield to the reduced motion preference. No paid film clips are used.

## Before publishing

- Replace null fields in src/store.json only after verification. Use international phone numbers with country code. Set address to a complete postal address for the Google Maps search. Confirm the returned pin and update index.html structured data. Replace the representative portrait if staff imagery is available.
- Replace fictional products and category illustrations with reviewed pack details and images. Check prescription status, manufacturer, applicable price ceilings, printed MRP, selling price and stock. Review all three languages and all sample notices in src/main.jsx and src/copy.js before changing them. Keep restricted products out of promotional content.
- Have the operator confirm licence classes, registration, applicable GSTIN, hours and actual service scope. Review all legal text and data handling with qualified local advisers. Set retention and grievance details before enabling email. The form prepares a draft and offers mailto only with a configured email. Delivery depends on the visitor sending it in their mail app.
- Review [Maharashtra FDA licensing](https://fda.maharashtra.gov.in/service/fda-drug-licenses-website-portal/), [Drugs Rules](https://cdsco.gov.in/opencms/resources/UploadCDSCOWeb/2022/drug_rules/Drugs%20Rules%2C%201945.pdf) and subsequent amendments, [NPPA](https://www.nppa.gov.in/en/faqs) and [DPDP commencement notification](https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf). These implementation notes do not establish compliance.
