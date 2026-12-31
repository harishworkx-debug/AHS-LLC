import fs from 'fs';

const services = [
  "heating-repair-ocala",
  "furnace-repair-ocala",
  "furnace-installation-ocala",
  "hvac-repair-ocala",
  "ac-repair-ocala",
  "ac-installation-ocala",
  "heat-pump-service-ocala",
  "hvac-maintenance-ocala",
  "thermostat-service-ocala",
  "indoor-air-quality-ocala"
];

const areas = [
  "silver-springs-shores",
  "belleview",
  "summerfield",
  "the-villages",
  "marion-oaks",
  "dunnellon",
  "anthony",
  "reddick",
  "citra",
  "ocala-estates"
];

const today = new Date().toISOString().split('T')[0];

let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

const addUrl = (loc) => {
  const url = loc === "/" ? "https://www.ahsheatingair.com/" : `https://www.ahsheatingair.com${loc}`;
  xml += `  <url>\n    <loc>${url}</loc>\n    <lastmod>${today}</lastmod>\n  </url>\n`;
};

// Core Pages (7 URLs)
addUrl("/");
addUrl("/services");
addUrl("/service-areas");
addUrl("/reviews");
addUrl("/about");
addUrl("/contact");
addUrl("/faq");

// Main Ocala Service Pages (10 URLs)
services.forEach(s => {
  addUrl("/" + s);
});

// Service-Location Pages (100 URLs: 10 services x 10 communities)
areas.forEach(a => {
  services.forEach(s => {
    const slug = "/" + s.replace("-ocala", "-" + a);
    addUrl(slug);
  });
});

// Community / Service Area Landing Pages (10 URLs)
areas.forEach(a => {
  addUrl("/" + a);
});

xml += `</urlset>\n`;

fs.writeFileSync('client/public/sitemap.xml', xml);
console.log('Generated sitemap.xml with all 127 canonical URLs successfully!');
