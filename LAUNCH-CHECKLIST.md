# Omaha Cybersecurity launch checklist

## Activate real inquiry delivery (blocking)
1. Create a Formspree form using the approved business mailbox. Verify the destination.
2. Edit business-config.js: set contactEmail to the confirmed public address and formspreeEndpoint to the exact https://formspree.io/f/... URL.
3. Before enabling, confirm privacy notice, designated privacy contact, processor/data location and retention. Submit a consented test and verify delivery.
4. Custom domain: cybersecurity.omahasuite.com if available and authorized. Configure DNS and GitHub Pages custom domain/HTTPS, then update canonical, social image URL, sitemap and robots.txt at the hostname root.
5. Analytics: event hooks are ready (Quote Open, Quote Submitted, Quote Delivery Failed, Quote Download, Pricing Reached, sample_report, checklist_download). Choose Plausible or Umami, configure domain and applicable consent/disclosure. No tracker is loaded until approved.

## Content and performance
- News compilation date: 2026-12-01. Review quarterly; verify original publisher URLs, dates, quantities and context.
- OWASP references describe a proposed scoped methodology, not certification. Review delivery practices, privacy policy, data processing, tester qualifications, and commercial terms before accepting paid engagements.
- Sample report is synthetic and not a real client report. Printable resources support browser Save as PDF.
- Social preview artwork is SVG; for LinkedIn and other crawlers, use a 1200x630 PNG after uploading it.
- Browser performance profiling, minification, per-chapter lazy loading and low-end mobile testing remain outstanding.
- GitHub Pages project robots.txt is under the project path; root robots policy is controlled by the hostname owner.
