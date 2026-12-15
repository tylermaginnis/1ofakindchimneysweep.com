// Generates the Louisville neighborhood subpages + neighborhoods.html index.
// Run: node scripts/generate-neighborhoods.mjs
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));

const PHONE_DISPLAY = "(502) 856-3591";
const PHONE_TEL = "tel:+15028563591";

const neighborhoods = [
  {
    slug: "highlands",
    name: "The Highlands",
    short: "Historic bungalows & craftsman homes",
    blurb:
      "The Highlands is one of Louisville's most beloved neighborhoods — tree-lined streets, " +
      "walkable Main Street shops, and blocks of historic bungalow and Craftsman homes. Those " +
      "beautiful older chimneys deserve a sweep who knows how to treat them right.",
    local:
      "Many Highlands homes were built long before modern flue liners and stainless inserts, and " +
      "the neighborhood's dense tree canopy adds moisture and creosote load to flues. Annual " +
      "sweeping plus a crown and flashing check keeps historic chimneys drafting cleanly.",
    bullets: [
      "Creosote removal for fireplaces used regularly through Louisville winters",
      "Crown and masonry inspection on historic brick and stone chimneys",
      "Flashing repair around chimney bases and roof intersections",
      "Spark arrestors and rain caps sized for older masonry flues",
      "Level 2 inspections for Highlands real estate closings"
    ]
  },
  {
    slug: "st-matthews",
    name: "St. Matthews",
    short: "Ranches & established custom homes",
    blurb:
      "St. Matthews mixes mid-century ranches with established custom homes, and fireplace season " +
      "here is serious business. Whether you burn wood nightly or fire up the hearth for holidays, " +
      "a clean, inspected chimney is the difference between a cozy fire and a smoky house.",
    local:
      "St. Matthews homes often have chimney runs through living spaces and shared masonry, so " +
      "proper containment and a careful sweep matter. We also handle gas log conversions and " +
      "insert check-ins common in this housing stock.",
    bullets: [
      "Annual chimney sweeping and creosote removal",
      "Level 1 and Level 2 inspections for buyers and sellers",
      "Damper replacement and smoke chamber repair",
      "Gas log and fireplace insert performance checks",
      "Chimney crown sealing against Louisville's freeze-thaw cycles"
    ]
  },
  {
    slug: "nulu",
    name: "NuLu / East Market District",
    short: "Historic brick & loft conversions",
    blurb:
      "NuLu's historic warehouse and brick façades give the East Market District its character — " +
      "and its share of aging masonry. From converted lofts to storefronts and row houses, " +
      "chimney and flue care here calls for an experienced eye on older brick.",
    local:
      "Repointing and crown restoration on 19th-century brick must be done with the right mortar " +
      "and a light touch so historic surfaces aren't damaged. Ezra handles sweeping, inspection, " +
      "and masonry repair with historic sensitivity.",
    bullets: [
      "Historic masonry repointing and tuckpointing",
      "Chimney crown repair and restoration",
      "Flue relining for converted and reused chimneys",
      "Creosote sweeping for wood-burning hearths",
      "Water damage and spall assessment after freeze-thaw seasons"
    ]
  },
  {
    slug: "cherokee-triangle",
    name: "Cherokee Triangle",
    short: "Tudor & colonial revival estates",
    blurb:
      "Cherokee Triangle's grand Craftsman, Tudor, and Colonial Revival homes were built with " +
      "chimneys meant to be seen — tall decorative stacks, elaborate crowns, and hand-fired brick. " +
      "Keeping them sound and safe is a specialty job.",
    local:
      "Ornate chimneys on Cherokee Triangle homes often show crown cracking and mortar joint " +
      "failure first. Early inspection catches small problems before Louisville's wet winters " +
      "turn them into expensive structural repairs.",
    bullets: [
      "Decorative chimney crown repair and restoration",
      "Full masonry joint inspection and repointing",
      "Flue video scanning and Level 2 inspections",
      "Creosote removal for regularly used fireplaces",
      "Chimney waterproofing and cap installation"
    ]
  },
  {
    slug: "germantown",
    name: "Germantown",
    short: "One of Louisville's oldest neighborhoods",
    blurb:
      "Germantown, tucked against the Ohio River on Louisville's west end, is one of the city's " +
      "oldest neighborhoods. Its 19th-century homes and river-proximate humidity are hard on " +
      "chimney masonry — but they're exactly the kind of character Ezra loves preserving.",
    local:
      "Freeze-thaw cycles plus river humidity cause spalling, efflorescence, and mortar erosion on " +
      "Germantown chimneys. An annual inspection with crown sealing goes a long way toward " +
      "protecting these historic stacks.",
    bullets: [
      "Spall repair and masonry restoration",
      "Chimney crown replacement and sealing",
      "Water-repellent treatments suited to historic brick",
      "Creosote sweeping and flue inspection",
      "Flashing and counterflashing repair"
    ]
  },
  {
    slug: "old-louisville",
    name: "Old Louisville",
    short: "America's largest Victorian district",
    blurb:
      "Old Louisville holds the nation's largest concentration of Victorian architecture — and with " +
      "that comes chimneys with character: corbelled stacks, decorative clay flue tiles, and " +
      "ornate brickwork. Caring for them takes knowledge and respect for the craft.",
    local:
      "Victorian chimneys frequently need crown rebuilds and joint repointing rather than full " +
      "replacement. Ezra inspects carefully and repairs only what's needed, keeping original " +
      "features intact wherever possible.",
    bullets: [
      "Victorian chimney assessment and repair planning",
      "Crown rebuilding that matches original profile",
      "Repointing with period-appropriate mortar",
      "Flue tile inspection and partial relining",
      "Annual sweeping for occupied historic homes"
    ]
  },
  {
    slug: "butchertown",
    name: "Butchertown",
    short: "Brick industrial heritage homes",
    blurb:
      "Butchertown's brick industrial past is now home to lofts, breweries, and restored row homes " +
      "side by side with newer development. Older chimneys in this neighborhood often hide years " +
      "of creosote and weather exposure — an inspection tells the real story.",
    local:
      "Mixed housing stock means mixed chimney systems: original masonry stacks, reused industrial " +
      "flues, and modern installs. Ezra evaluates each on its own merits and recommends only the " +
      "work your chimney actually needs.",
    bullets: [
      "Chimney sweeping and creosote removal",
      "Level 2 inspections for lofts and row homes",
      "Masonry repair and repointing",
      "Flue lining for damaged or unlined stacks",
      "Rain cap and spark arrestor installation"
    ]
  },
  {
    slug: "shively",
    name: "Shively",
    short: "Post-war ranches & bungalows",
    blurb:
      "Shively's post-war ranches and bungalows keep thousands of Louisville families warm, and " +
      "their chimneys work hard every winter. A dependable annual sweeping is the simplest " +
      "maintenance your home can get.",
    local:
      "Many Shively homes have original or early-replaced dampers and modest masonry chimneys that " +
      "benefit from crown sealing and damper checks. Ezra makes the process quick, clean, and " +
      "inexpensive — the way it should be.",
    bullets: [
      "Fast, affordable annual chimney sweeping",
      "Damper inspection, repair, and replacement",
      "Chimney crown sealing and minor masonry repair",
      "Creosote and soot removal from flue and firebox",
      "Pre-purchase chimney inspections"
    ]
  },
  {
    slug: "fern-creek",
    name: "Fern Creek",
    short: "Wood-burning country living",
    blurb:
      "Out east toward the hills, Fern Creek homes lean on their fireplaces — when the cold snaps, " +
      "wood heat is often the main event. Heavy use means heavier creosote, and creosote means " +
      "sweeping.",
    local:
      "Frequent burning builds creosote faster in Fern Creek, so homes that heat with wood should " +
      "consider more than one sweeping per heating season. Ezra will honestly advise on schedule " +
      "based on your burn habits.",
    bullets: [
      "Heavy-creosote sweeping and removal",
      "Flue and smoke chamber inspection",
      "Chimney caps and animal guards for rural lots",
      "Wood stove and fireplace insert evaluations",
      "Carbon monoxide and draft testing"
    ]
  },
  {
    slug: "jeffersontown",
    name: "Jeffersontown",
    short: "\u201CJ-Town\u201D — old meets new",
    blurb:
      "Jeffersontown blends older homes near the historic district with newer subdivisions along " +
      "the west end — and every style needs chimney care, just different care. J-Town homeowners " +
      "get the same one-of-a-kind service either way.",
    local:
      "Newer J-Town homes may have builder-grade fireboxes that still need annual sweeping, while " +
      "older houses nearby benefit from damper upgrades and smoke chamber parging. Ezra tailors " +
      "the inspection to the home.",
    bullets: [
      "Chimney sweeping for all fireplace types",
      "Level 2 real estate inspections",
      "Damper and firebox repairs",
      "Crown and masonry assessment",
      "Gas log venting and performance checks"
    ]
  },
  {
    slug: "lyndon",
    name: "Lyndon",
    short: "Established northeast Louisville",
    blurb:
      "Lyndon's mature streets and solid older housing stock mean charming chimneys with decades " +
      "of history. Some have never been swept in years — and that's exactly what Ezra is there " +
      "to fix.",
    local:
      "Established Lyndon homes often show crown deterioration and loose mortar after years of " +
      "weather exposure. A thorough inspection plus targeted repair is almost always smarter — " +
      "and cheaper — than replacement.",
    bullets: [
      "Full chimney sweeping, including long-overdue cleanings",
      "Crown crack repair and sealing",
      "Masonry repointing and repair",
      "Flue inspection with video scanning",
      "Chimney cap installation"
    ]
  },
  {
    slug: "middletown",
    name: "Middletown",
    short: "Family neighborhoods & hearth upgrades",
    blurb:
      "Middletown's family-friendly subdivisions and expanding housing market mean plenty of " +
      "fireplace additions, hearth remodels, and resale inspections. Whatever stage your home is " +
      "in, the chimney should be sorted before the fire is lit.",
    local:
      "New fireplace installs and gas conversions in Middletown benefit from a professional " +
      "inspection before first burn, and growing families should schedule annual sweepings as " +
      "hearth use ramps up in the fall.",
    bullets: [
      "Pre-burn inspection for new fireplaces and inserts",
      "Annual sweeping and creosote removal",
      "Gas log installation verification",
      "Level 2 inspections for home sales",
      "Damper and firebox assessments"
    ]
  }
];

function header() {
  return `  <link rel="stylesheet" href="styles.css">
</head>
<body>

<header class="site-header">
  <div class="container header-inner">
    <a href="index.html" class="brand">
      <svg class="brand-logo" width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="16" y="14" width="16" height="30" rx="1" fill="#a63d28"/>
        <rect x="14" y="12" width="20" height="5" rx="1" fill="#87301e"/>
        <path d="M24 10c-2-3 2-4 0-7 4 2 1 5 3 7h-3z" fill="#e07a3f"/>
        <path d="M20 9c-1.4-2 1.2-2.8 0-4.8 2.7 1.4.7 3.4 2 4.8h-2z" fill="#e07a3f" opacity="0.8"/>
        <path d="M18 20h12M18 26h12M18 32h12M18 38h12" stroke="#87301e" stroke-width="1.4"/>
      </svg>
      <span class="brand-text">
        <span class="brand-name">1 of a Kind Chimney Sweep</span>
        <span class="brand-sub">Louisville, Kentucky</span>
      </span>
    </a>
    <nav class="site-nav" aria-label="Main navigation">
      <a href="index.html">Home</a>
      <a href="index.html#services">Services</a>
      <a href="neighborhoods.html">Neighborhoods</a>
      <a class="btn btn-phone" href="${PHONE_TEL}">${PHONE_DISPLAY}</a>
    </nav>
  </div>
</header>
`;
}

function footer() {
  return `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div>
        <h3>1 of a Kind Chimney Sweep</h3>
        <p>Serving Louisville, Kentucky and the surrounding communities with chimney
        sweeping, inspections, and masonry repair.</p>
        <p><strong>Ezra Mills</strong><br>
        Phone: <a href="${PHONE_TEL}">${PHONE_DISPLAY}</a></p>
      </div>
      <div>
        <h3>Services</h3>
        <ul class="footer-list">
          <li><a href="index.html#services">Chimney Sweeping</a></li>
          <li><a href="index.html#services">Inspections</a></li>
          <li><a href="index.html#services">Masonry &amp; Repointing</a></li>
          <li><a href="index.html#services">Flue Liners &amp; Relining</a></li>
        </ul>
      </div>
      <div>
        <h3>Neighborhoods</h3>
        <ul class="footer-list">
          <li><a href="highlands.html">The Highlands</a></li>
          <li><a href="st-matthews.html">St. Matthews</a></li>
          <li><a href="old-louisville.html">Old Louisville</a></li>
          <li><a href="neighborhoods.html">All neighborhoods →</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      &copy; 2025 1 of a Kind Chimney Sweep — Ezra Mills — Louisville, KY. All rights reserved.
    </div>
  </div>
</footer>

</body>
</html>
`;
}

function neighborhoodNav(current) {
  const links = neighborhoods
    .map((n) => {
      const cls = n.slug === current ? ' class="hood-link is-current"' : ' class="hood-link"';
      return `        <a${cls} href="${n.slug}.html"><strong>${n.name}</strong><span>${n.short}</span></a>`;
    })
    .join("\n");
  return `      <div class="hood-grid">
${links}
      </div>`;
}

function hoodPage(n) {
  const title = `Chimney Sweep in ${n.name}, Louisville KY | 1 of a Kind Chimney Sweep`;
  const desc = `Professional chimney sweeping, inspections, and repairs in ${n.name}, Louisville, Kentucky. Ezra Mills — call ${PHONE_DISPLAY}.`;
  const bullets = n.bullets.map((b) => `        <li>${b}</li>`).join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${desc}">
${header()}
<main>

  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="index.html">Home</a> &rsaquo; <a href="neighborhoods.html">Neighborhoods</a> &rsaquo; ${n.name}
      </nav>
      <h1>Chimney Sweep Services in ${n.name}</h1>
      <p>Louisville, Kentucky — local, reliable chimney sweeping, inspections, and masonry repair by Ezra Mills.</p>
    </div>
  </section>

  <section class="section">
    <div class="container two-col">
      <div class="prose">
        <h2>Chimney Care in ${n.name}</h2>
        <p>${n.blurb}</p>
        <h3 class="mt-2">What we handle in ${n.name}</h3>
        <ul class="feature-list">
${bullets}
        </ul>
      </div>
      <div>
        <div class="info-box">
          <h3>Local chimney notes: ${n.name}</h3>
          <p>${n.local}</p>
          <p class="text-center mt-2">
            <a class="btn btn-phone" href="${PHONE_TEL}">Call ${PHONE_DISPLAY}</a>
          </p>
        </div>
      </div>
    </div>
  </section>

  <section class="cta-band">
    <div class="container">
      <h2>Book Your ${n.name} Chimney Appointment</h2>
      <p>Sweeping, inspections, and repairs — one call handles it all. Ezra Mills serves
      ${n.name} and all of Louisville, Kentucky.</p>
      <a class="btn" href="${PHONE_TEL}">📞 ${PHONE_DISPLAY}</a>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container">
      <div class="section-head">
        <h2>More Louisville Neighborhoods</h2>
      </div>
${neighborhoodNav(n.slug)}
    </div>
  </section>

</main>
${footer()}`;
}

function indexPage() {
  const cards = neighborhoods
    .map(
      (n) => `      <div class="card">
        <h3><a href="${n.slug}.html">${n.name}</a></h3>
        <p>${n.blurb}</p>
      </div>`
    )
    .join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Louisville Neighborhoods We Serve | 1 of a Kind Chimney Sweep</title>
  <meta name="description" content="1 of a Kind Chimney Sweep serves chimney sweeping, inspection, and repair across Louisville, Kentucky neighborhoods. Ezra Mills — ${PHONE_DISPLAY}.">
${header()}
<main>

  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="index.html">Home</a> &rsaquo; Neighborhoods
      </nav>
      <h1>Louisville Neighborhoods We Serve</h1>
      <p>From historic Victorian districts to post-war ranches, Ezra Mills brings one-of-a-kind
      chimney care to homes across Louisville, Kentucky.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="grid grid-2">
${cards}
      </div>
    </div>
  </section>

  <section class="cta-band">
    <div class="container">
      <h2>Don't See Your Neighborhood?</h2>
      <p>Ezra serves Louisville and the surrounding communities — call and ask.</p>
      <a class="btn" href="${PHONE_TEL}">📞 ${PHONE_DISPLAY}</a>
    </div>
  </section>

</main>
${footer()}`;
}

for (const n of neighborhoods) {
  writeFileSync(join(ROOT, `${n.slug}.html`), hoodPage(n), "utf8");
  console.log(`wrote ${n.slug}.html`);
}
writeFileSync(join(ROOT, "neighborhoods.html"), indexPage(), "utf8");
console.log("wrote neighborhoods.html");