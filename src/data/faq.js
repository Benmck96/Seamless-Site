// Frequently asked questions — used by /faq (both languages), the FAQPage
// schema on that page, and /llms.txt. Answers may contain simple HTML links.
// Keep claims in line with products.js and the Technical page: only the hollow
// Seamless Fascia Post carries the QAI code evaluations.

export const faqs = [
  {
    q: 'What is Seamless?',
    a: 'Seamless is a line of engineered wood posts, timbers and boards made by CureWood Engineered Building Products in British Columbia, Canada. Posts and timbers are built from real wood in either hollow-core or solid laminated construction, and arrive as one finished piece instead of being wrapped or assembled on site.',
  },
  {
    q: 'Are Seamless posts real wood?',
    a: 'Yes. Every face is real wood — Western Red Cedar, SPF (spruce-pine-fir), Douglas-fir or pressure-treated western species. It is not a print, a plastic wrap or a composite.',
  },
  {
    q: 'What is the difference between hollow-core and solid Seamless posts?',
    a: 'Hollow-core posts are lighter to handle and have a built-in channel for running wiring out of sight. Solid laminated posts are solid wood all the way through and come in more sizes (including 4x4). Both have the same finished appearance. Each product page has a Hollow / Solid switch.',
  },
  {
    q: 'Can hollow-core Seamless posts carry structural loads?',
    a: 'The hollow Seamless Fascia Post is code-evaluated by QAI Laboratories — report CERUS-1064 for the USA and CERcan-1065 for Canada — with published allowable axial loads for 6x6 and 8x8 posts from 6′ to 12′. See the <a href="/technical">Technical page</a> for the load tables. For other Seamless lines, structural use should be confirmed by the project designer or engineer of record.',
  },
  {
    q: 'What sizes and lengths are available?',
    a: 'Hollow-core posts and timbers come in 6x6 and 8x8, typically in 8′ to 12′ lengths (Cedar Timbers also in 6′). Solid laminated posts add 4x4 and other sizes, in the same 8′ to 12′ lengths (Cedar Timbers from 6′). Seamless Cedar Boards come in 1x4 to 1x16 in 16′ and 20′ lengths. Each <a href="/products">product page</a> lists its exact sizes, lengths and finishes.',
  },
  {
    q: 'Can I paint or stain Seamless posts?',
    a: 'Yes. The Seamless Fascia Post arrives primed (Grey or Cedar-Brown) and ready for a final paint coat on site. Cedar Timbers come in natural Western Red Cedar, and the Douglas-fir lines take stain evenly. Seamless Treated comes in Tanatone brown. Follow the installation guide for finishing requirements.',
  },
  {
    q: 'Which Seamless product should I use where the post meets the ground?',
    a: 'Seamless Treated and Seamless-Solid Treated are built for demanding exterior use. They are pressure treated with Copper Azole, which protects against rot, decay and termite attack. Elevated post bases that keep the end grain clear of standing water are also shown on the <a href="/technical">Technical page</a>.',
  },
  {
    q: 'Can I run wiring through a Seamless post?',
    a: 'Yes, with the hollow-core versions. The hollow core is a built-in utility channel, so lighting and other wiring can run through the post out of sight.',
  },
  {
    q: 'What hardware do Seamless posts use?',
    a: 'Seamless posts work with standard structural hardware, including Simpson Strong-Tie post bases and caps. The <a href="/technical">Technical page</a> shows typical connections: post caps, corner caps, elevated and concealed bases, knife plates and notched beams.',
  },
  {
    q: 'What warranty comes with Seamless?',
    a: 'Seamless Cedar Timbers carry a 25-year limited warranty. The Fascia Post, Treated and Douglas-fir lines carry a 15-year limited warranty. Proper handling, moisture management, fastening and finishing are required to keep warranty coverage.',
  },
  {
    q: 'How is Seamless different from a fiberglass or PVC column?',
    a: 'Seamless is real wood, not plastic. It looks and finishes like solid timber, is made from renewable British Columbia fiber, and stores carbon for the life of the building. See <a href="/compare">Seamless vs. other post options</a> for a side-by-side comparison.',
  },
  {
    q: 'How do I get pricing or buy Seamless?',
    a: 'Reach CureWood through the <a href="/contact">contact page</a> (https://www.curewood.co/contact). Tell us the product, size, length and quantity and where the project is, and we will get you pricing and supply details.',
  },
  {
    q: 'Can I send Seamless specs to my engineer or architect?',
    a: 'Yes. The <a href="/substitution">product substitution page</a> emails a package of spec sheets, structural data and code evaluation to an engineer, architect, builder or homeowner in seconds.',
  },
];

/** Plain text for schema and llms.txt (links reduced to their text). */
export const stripHtml = (s) => String(s).replace(/<[^>]+>/g, '');
