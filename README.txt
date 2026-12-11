TNC Group - Website
===================

A complete, ready-to-deploy static website for TNC Group (The Tree Ninja Ltd),
tree surgery and vegetation management based in the Franklin district,
servicing North Waikato and the greater Auckland area.

Files
-----
index.html      Homepage (conversion-focused: hero, accreditations, services,
                about, coverage rings, call band, quote form, footer)
services.html   The six services in detail
about.html      The company, safety standards and how a job runs
areas.html      Areas covered (interactive coverage rings)
contact.html    Contact details and quote form
styles.css      All styling (design system: tokens, components, responsive)
main.js         Menu, scroll reveals, service photo previews, coverage rings,
                form-to-email composer, hero drift
robots.txt      Search engine rules (points to the sitemap)
sitemap.xml     Sitemap (uses https://tncgroup.co.nz/ - see "Going live")
site.webmanifest Browser manifest (theme colour, icons)
fonts/          Archivo variable font, self-hosted (OFL licence)
img/            Company logo (original), white logo, photography from the
                company website, accreditation marks, favicons

The contact form
----------------
The "Request a quote" form works without a backend: pressing "Send enquiry"
opens the visitor's email app with a message pre-filled and addressed to
info@tncgroup.co.nz. Every phone number is a tap-to-call link (0800 254 6237),
and text (021 053 4830) and email links are live throughout.

To collect enquiries without opening an email app instead, connect the form
on contact.html (and the same form on index.html / services.html) to a form
service. Two options that need no code changes to the rest of the site:

1. Netlify (if hosting there): add  data-netlify="true"  to each <form> tag.
2. Formspree (works on any host): replace the <form ...> opening tag with
   <form action="https://formspree.io/f/YOUR_ID" method="POST"> and remove
   the data-quote-form attribute. Create YOUR_ID at formspree.io.

Going live
----------
The site is flat HTML: upload the contents of this folder to your web host
(cPanel: public_html; Netlify or Cloudflare Pages: drag the folder in;
GitHub Pages: commit the files and enable Pages on the branch).

The sitemap, robots.txt and every page assume the domain https://tncgroup.co.nz/
If the site will live on a different domain, search-and-replace
"tncgroup.co.nz" in the five HTML files, robots.txt and sitemap.xml.

Credits and licences
---------------------
- Archivo typeface by Omnibus-Type, SIL Open Font License (fonts/ folder).
- Nīkau photograph: "Nikau palms along stream at Scotts Beach in Kahurangi
  National Park" by Pseudopanax at English Wikipedia, CC BY 4.0, via
  Wikimedia Commons. Credited in the page footers where it appears.
- Pōhutukawa photograph (Cornwallis Beach): CC0, via rawpixel.
- All other photography, the TNC Group logos and the accreditation marks
  are the company's own assets, carried over from the existing website.

Content notes
-------------
- Every fact on the site (services, areas, hours, phone numbers, email,
  accreditations) comes from the company's existing website. Nothing was
  invented: no reviews, awards, insurance claims, years of experience or
  suburb lists were added.
- If coverage details, hours or services change, update: the header (all
  five pages), the homepage coverage section, contact.html and the footer
  contact block.

Browser support: all modern browsers (Chrome, Edge, Firefox, Safari),
desktop, tablet and phone. No build step, no dependencies.
