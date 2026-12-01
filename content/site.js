const site = {
  name: 'Solenne',
  mark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M12 2.6l3.1 6.6 7.1.8-5.3 4.8 1.5 7-6.4-3.6-6.4 3.6 1.5-7L2.8 10l7.1-.8z"/></svg>',
  meta: {
    title: 'Maison Solenne — Fine Jewellery',
    description: 'Solenne is a fine jewellery maison in Cairo making solid gold pieces to order: signets, chains and stones set by hand in our own atelier.',
    home: 'Fine jewellery',
    about: 'The maison',
    services: 'Collections',
    work: 'Pieces',
    pricing: 'The guide',
    journal: 'Journal',
    faq: 'Questions',
    contact: 'Appointments',
    careers: 'Atelier',
  },
  nav: [
    { label: 'Collections', href: '/services' },
    { label: 'Pieces', href: '/work' },
    { label: 'Maison', href: '/about' },
    { label: 'Guide', href: '/pricing' },
    { label: 'Journal', href: '/journal' },
  ],
  headerCta: { label: 'Book an appointment', href: '/contact' },
  contact: { email: 'atelier@solenne.example', phone: '+20 100 000 0000', address: '22 Sharia Brazil, Zamalek, Cairo', hours: 'Sunday to Thursday, 11:00 – 19:00' },
  footer: {
    blurb: 'Solid gold, set by hand, made to order in Cairo. Four collections and a bespoke service.',
    columns: [
      { title: 'Maison', links: [ { label: 'The maison', href: '/about' }, { label: 'Atelier', href: '/careers' }, { label: 'Journal', href: '/journal' }, { label: 'Appointments', href: '/contact' } ] },
      { title: 'Collections', links: [ { label: 'Signet', href: '/services/signet' }, { label: 'Chain', href: '/services/chain' }, { label: 'Stone', href: '/services/stone' }, { label: 'Bespoke', href: '/services/bespoke' } ] },
      { title: 'Practical', links: [ { label: 'The guide', href: '/pricing' }, { label: 'Questions', href: '/faq' }, { label: 'Pieces', href: '/work' } ] },
    ],
    legal: '© 2026 Maison Solenne. Demonstration website.',
    note: 'A fictional maison built as a frontend showcase.',
  },
  pages: {
    home: [
      { type: 'hero', scene: 'ring', variant: 'full', eyebrow: 'Fine jewellery · Cairo', title: 'Gold, made to be worn out.', sub: 'Solid 18k gold, set by hand, made to order in an atelier in Zamalek. Nothing plated, nothing hollow, nothing made twice.', image: '/images/solenne-hero.jpg', imageAlt: 'Gold signet ring on black velvet', actions: [ { label: 'See the collections', href: '/services' }, { label: 'Book an appointment', href: '/contact', style: 'ghost' } ], meta: ['18k solid gold', 'Made to order', 'Cairo'] },
      { type: 'stats', items: [ { value: '18k', label: 'Solid gold' }, { value: '4', label: 'Collections' }, { value: '3', label: 'Weeks to make' }, { value: '1996', label: 'Maison founded' } ] },
      { type: 'cards', eyebrow: 'Collections', title: 'Four collections, one bench.', text: 'Everything is made by the same three jewellers, to order, from drawings you approve before we cut metal.', action: { label: 'All collections', href: '/services' }, cols: 4, items: [
        { num: '01', title: 'Signet', text: 'Hand-carved signet rings in 18k gold, with or without an engraved crest.', href: '/services/signet' },
        { num: '02', title: 'Chain', text: 'Hand-linked chains, soldered link by link, in four weights and three lengths.', href: '/services/chain' },
        { num: '03', title: 'Stone', text: 'Sapphires, emeralds and old-cut diamonds, set in gold by hand.', href: '/services/stone' },
        { num: '04', title: 'Bespoke', text: 'A commission from a sketch, a stone you already own, or a piece to remake.', href: '/services/bespoke' },
      ] },
      { type: 'split', eyebrow: 'The maison', title: 'One bench, three jewellers, no factory.', body: ['Every Solenne piece is made in the same room on Sharia Brazil, by three jewellers who have worked together for nineteen years.', 'We do not cast in batches or plate base metal. A ring that leaves this atelier is solid 18k, hallmarked, and can be resized by the person who made it.'], bullets: ['Solid 18k gold, hallmarked', 'Hand-set stones', 'Made to order in three to five weeks', 'Free resizing for life'], image: '/images/solenne-atelier.jpg', imageAlt: 'Jeweller setting a stone' },
      { type: 'gallery', eyebrow: 'Details', title: 'Close enough to see the work.', items: [ { src: '/images/solenne-portrait.jpg', alt: 'Gold chain worn', span: 8 }, { src: '/images/solenne-earrings.jpg', alt: 'Gold hoop earrings', span: 4 }, { src: '/images/solenne-boutique.jpg', alt: 'Boutique interior', span: 12 } ] },
      { type: 'steps', eyebrow: 'How it works', title: 'From appointment to box.', items: [
        { title: 'An appointment', text: 'One hour in the atelier or a video call. You see the pieces, try the weights, and we talk about what you actually wear.' },
        { title: 'A drawing and a price', text: 'You approve a drawing and a fixed price before any metal is cut. No deposit until you approve both.' },
        { title: 'Made in three to five weeks', text: 'Cast, set, polished and hallmarked in the atelier. You get photographs at each stage.' },
        { title: 'Fitting and aftercare', text: 'A fitting on collection, free resizing for life, and cleaning whenever you are in Zamalek.' },
      ] },
      { type: 'statement', quote: 'Buy one thing you will still wear in twenty years.', cite: 'Maison note' },
      { type: 'cta', title: 'Book an hour at the bench.', text: 'Appointments Sunday to Thursday. Bring the pieces you already wear and we will work around them.', actions: [ { label: 'Book an appointment', href: '/contact' } ] },
    ],
    about: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Maison' } ], title: 'A workshop that never became a factory.', text: 'Solenne was founded in 1996 above a goldsmith\'s shop in Zamalek, and has stayed the same size on purpose.' },
      { type: 'split', eyebrow: 'The maison', title: 'Three jewellers, nineteen years together.', body: ['The maison was started by a goldsmith who trained in Alexandria and a stone-setter who trained in Beirut. They took on one apprentice in 2007; she now runs the bench.', 'We make around four hundred pieces a year. That number has not changed since 2010, because it is the number three people can make properly.'], bullets: ['Founded 1996 in Zamalek', 'Three jewellers, one apprentice', 'Around 400 pieces a year', 'Everything hallmarked in-house'], image: '/images/solenne-atelier.jpg', imageAlt: 'At the jeweller\'s bench' },
      { type: 'cards', eyebrow: 'Principles', title: 'Four rules at the bench.', cols: 2, items: [
        { num: '01', title: 'Solid gold, always.', text: 'No plating, no hollow links, no gold-filled. If a piece is not solid 18k, we do not make it.' },
        { num: '02', title: 'Set by hand.', text: 'Every stone is set with hand tools. It takes longer and it holds better than a cast setting.' },
        { num: '03', title: 'One price, agreed first.', text: 'The price you approve with the drawing is the price you pay, even if the gold price moves while we make it.' },
        { num: '04', title: 'Repair what we made.', text: 'Free resizing for life, and repairs at cost for anything that came off this bench.' },
      ] },
      { type: 'index', eyebrow: 'Timeline', title: 'Thirty years.', items: [
        { title: '1996 — Founded', meta: 'One bench in Zamalek', href: '/about' },
        { title: '2003 — The setting room', meta: 'Stones brought in-house', href: '/about' },
        { title: '2012 — Chain collection', meta: 'Hand-linked, no cast links', href: '/services/chain' },
        { title: '2019 — Bespoke service', meta: 'Commissions from sketches', href: '/services/bespoke' },
        { title: '2026 — Fourth jeweller', meta: 'The apprentice takes the bench', href: '/careers' },
      ] },
      { type: 'cta', title: 'Come and see the bench.', text: 'The atelier is open for appointments Sunday to Thursday.', actions: [ { label: 'Book a visit', href: '/contact' } ] },
    ],
    services: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Collections' } ], title: 'Collections', text: 'Four collections, all made to order. Each page lists the metals, the weights and the price bands in full.' },
      { type: 'faq', eyebrow: 'Choosing', title: 'Where to start.', items: [
        { q: 'I have never bought fine jewellery.', a: 'Start with a chain or a plain signet. They are the two pieces people wear every day, and both can be added to later.' },
        { q: 'Can I combine collections?', a: 'Yes. Most clients end up with a signet, a chain and one stone piece worn together.' },
        { q: 'Do you make men\'s pieces?', a: 'About half of what leaves the bench is unisex. Sizing and weight are the only differences.' },
      ] },
      { type: 'cta', title: 'See them in the metal.', text: 'Photographs cannot show weight. An appointment can.', actions: [ { label: 'Book an appointment', href: '/contact' } ] },
    ],
    work: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Pieces' } ], title: 'Pieces', text: 'Three commissions from the last two years, with the decisions behind them.' },
      { type: 'cta', title: 'Commission your own.', text: 'Bring a sketch, a stone, or a piece you want remade.', actions: [ { label: 'Book an appointment', href: '/contact' } ] },
    ],
    pricing: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Guide' } ], title: 'The guide', text: 'What our pieces cost and why. Published because jewellery pricing is usually a mystery, and it does not need to be.' },
      { type: 'pricing', eyebrow: 'Price bands', title: 'Three ways in.', text: 'Prices in Egyptian pounds, including VAT, at the gold price of the day the order is confirmed.', items: [
        { name: 'Chain', price: 'EGP 34,000', unit: 'from', text: 'Hand-linked, 18k, 45 cm.', features: ['Solid 18k gold', 'Hand-soldered links', 'Three weights', 'Free resizing'], cta: 'Enquire' },
        { name: 'Signet', price: 'EGP 52,000', unit: 'from', text: 'The everyday ring.', features: ['Hand-carved face', 'Optional crest engraving', 'Solid 18k gold', 'Free resizing for life'], featured: true, cta: 'Enquire' },
        { name: 'Stone', price: 'EGP 96,000', unit: 'from', text: 'Set stones, priced by the stone.', features: ['Hand-set', 'Certified stones over 0.5 ct', 'Old-cut diamonds available', 'Valuation for insurance'], cta: 'Enquire' },
      ] },
      { type: 'table', eyebrow: 'What drives the price', title: 'Where the money goes.', head: ['Element', 'Share of price', 'Notes'], rows: [
        ['Gold', '45 – 60%', 'Priced at the day of order'],
        ['Stones', '0 – 40%', 'Certified above 0.5 ct'],
        ['Labour', '20 – 25%', 'Bench time, setting, finishing'],
        ['Hallmarking and box', '3%', 'Included'],
        ['Our margin', '12%', 'Fixed, not negotiable'],
      ] },
      { type: 'faq', eyebrow: 'Buying', title: 'Money questions.', items: [
        { q: 'Is the price fixed if gold moves?', a: 'Yes, once you approve the drawing and pay the deposit. We carry the difference in either direction.' },
        { q: 'How much is the deposit?', a: 'Half on approval, half on collection. For bespoke commissions with stones, a third on approval.' },
        { q: 'Do you buy gold back?', a: 'We buy back Solenne pieces at the gold value plus a small premium, and we will always tell you what the piece is worth before you decide.' },
      ] },
      { type: 'cta', title: 'Ask for a quote.', text: 'Send a sketch or a photograph and we will price it before you visit.', actions: [ { label: 'Write to us', href: '/contact' } ] },
    ],
    journal: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Journal' } ], title: 'Journal', text: 'Notes from the bench: gold, stones, sizing, and the pieces people bring us to remake.' },
      { type: 'cta', title: 'Four letters a year.', text: 'We write when there is a piece worth talking about.', actions: [ { label: 'Write to us', href: '/contact' } ] },
    ],
    faq: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Questions' } ], title: 'Questions', text: 'Sizing, care, gold and stones. Answered the way we answer them at the bench.' },
      { type: 'faq', eyebrow: 'The pieces', title: 'Gold and stones.', items: [
        { q: 'Is the gold recycled?', a: 'About 80% of what we use is recycled gold, refined in Cairo. We will tell you which pieces are and which are not.' },
        { q: 'What does 18k mean?', a: '75% pure gold, alloyed for hardness. It is the standard for fine jewellery because 22k is too soft to hold a setting.' },
        { q: 'Are the stones certified?', a: 'Stones above 0.5 carat come with a certificate from an independent laboratory. Smaller stones are graded in-house and priced accordingly.' },
        { q: 'Can you use my grandmother\'s stones?', a: 'Yes, and often. We assess them first, then quote the setting work on its own.' },
      ] },
      { type: 'faq', eyebrow: 'Practical', title: 'Sizing and care.', items: [
        { q: 'How do I know my ring size?', a: 'We measure at the appointment, or send you a sizing strip. Never guess from another ring.' },
        { q: 'Can a ring be resized later?', a: 'Yes, free, for life, on pieces we made. Signets with an engraved face can be resized up to two sizes.' },
        { q: 'How should I clean it?', a: 'Warm water, a drop of washing-up liquid, a soft brush. No ultrasonic cleaners on emeralds.' },
        { q: 'Do you insure pieces?', a: 'We provide a valuation document for insurance. The policy is yours to arrange.' },
      ] },
      { type: 'cta', title: 'Ask something else.', text: 'Every message is answered by someone at the bench.', actions: [ { label: 'Contact us', href: '/contact' } ] },
    ],
    contact: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Appointments' } ], title: 'Book an appointment.', text: 'One hour in Zamalek, or a video call if you are not in Cairo. No obligation to buy anything.' },
      { type: 'form', eyebrow: 'Appointments', title: 'Tell us what you have in mind.', body: ['A commission, a resizing, a stone you want set, or just a look at the collections.', 'We confirm within one working day.'], details: [
        { label: 'Atelier', value: '22 Sharia Brazil, Zamalek, Cairo' },
        { label: 'Telephone', value: '+20 100 000 0000' },
        { label: 'Email', value: 'atelier@solenne.example' },
        { label: 'Hours', value: 'Sunday to Thursday, 11:00 – 19:00' },
      ], fields: { label: 'Reason for visit', options: ['Viewing the collections', 'Bespoke commission', 'Resizing or repair', 'Setting a stone I own', 'Something else'] } },
      { type: 'info', items: [
        { label: 'Atelier', lines: ['22 Sharia Brazil, Zamalek', 'Second floor, by appointment'] },
        { label: 'Video calls', lines: ['For clients outside Cairo', 'Same hour, same drawings'] },
        { label: 'Response', lines: ['One working day', 'Same day for repairs'] },
      ] },
    ],
    careers: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Atelier' } ], title: 'Atelier', text: 'Three jewellers and one apprentice. We take an apprentice roughly every five years, and we keep them.' },
      { type: 'split', eyebrow: 'Working here', title: 'Two years before you set a stone.', body: ['Apprentices spend the first year on finishing: filing, polishing, chain assembly. The second year on simple settings under supervision.', 'It is quiet, repetitive work and it rewards patience. The last apprentice is now the fourth jeweller.'], bullets: ['Two-year apprenticeship, paid', 'One day a week at technical college', 'Bench time protected', 'Profit share after three years'], image: '/images/solenne-atelier.jpg', imageAlt: 'Setting a stone' },
      { type: 'cards', eyebrow: 'Open roles', title: 'One position.', cols: 2, items: [
        { num: 'Apprenticeship', title: 'Bench apprentice', text: 'Two years, paid, starting with finishing and chain work. No experience required; patience required.', href: '/contact', cta: 'Apply' },
      ] },
      { type: 'cta', title: 'Write anyway.', text: 'We keep letters, not CVs, and we call when a bench opens.', actions: [ { label: 'Write to us', href: '/contact' } ] },
    ],
  },
  services: [
    { slug: 'signet', title: 'Signet', summary: 'Hand-carved signet rings in 18k gold, with or without an engraved crest.', cardImage: '/images/solenne-hero.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Collections', href: '/services' }, { label: 'Signet' } ], title: 'Signet', text: 'A ring with a flat face, carved by hand, meant to be worn every day and handed on.' },
      { type: 'split', eyebrow: 'The piece', title: 'The face is carved, not cast.', body: ['Most signets are cast from a mould, which leaves a face that is slightly rounded and slightly soft. Ours are carved after casting, so the face is flat and the edges are sharp.', 'A crest can be engraved by hand, or left blank until you know what you want on it.'], bullets: ['Solid 18k gold', 'Hand-carved face', 'Optional hand engraving', 'Free resizing for life'], image: '/images/solenne-hero.jpg', imageAlt: 'Signet ring' },
      { type: 'table', eyebrow: 'Details', title: 'Signet, in full.', head: ['', 'Detail'], rows: [ ['Metal', '18k yellow, rose or white gold'], ['Weights', '8 g, 11 g, 15 g'], ['Face', 'Oval, cushion or round'], ['Engraving', 'Hand-cut, included'], ['Lead time', '3 – 4 weeks'], ['Price', 'From EGP 52,000'] ] },
      { type: 'cta', title: 'Draw the face with us.', text: 'Bring a family crest or a set of initials; we will draw it before cutting.', actions: [ { label: 'Book an appointment', href: '/contact' } ] },
    ] },
    { slug: 'chain', title: 'Chain', summary: 'Hand-linked chains, soldered link by link, in four weights and three lengths.', cardImage: '/images/solenne-earrings.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Collections', href: '/services' }, { label: 'Chain' } ], title: 'Chain', text: 'Hand-linked, hand-soldered, in four weights. The piece most clients wear every day.' },
      { type: 'split', eyebrow: 'The piece', title: 'No cast links, no hollow.', body: ['Each link is formed from wire, closed and soldered by hand. It takes about nine hours for a 50 cm chain, which is why we make few of them.', 'The clasp is the part that fails first on any chain, so we make our own: a solid box clasp with a safety catch.'], bullets: ['Solid 18k gold', 'Hand-formed and soldered links', 'Four weights: 2.2 – 6.5 mm', 'Solid box clasp with safety catch'], image: '/images/solenne-earrings.jpg', imageAlt: 'Gold chain and hoops' },
      { type: 'table', eyebrow: 'Details', title: 'Chain, in full.', head: ['', 'Detail'], rows: [ ['Metal', '18k yellow or rose gold'], ['Lengths', '40, 45, 50 cm'], ['Weights', '2.2 mm to 6.5 mm'], ['Clasp', 'Solid box, safety catch'], ['Lead time', '3 – 5 weeks'], ['Price', 'From EGP 34,000'] ] },
      { type: 'cta', title: 'Try the weights.', text: 'Weight is the whole decision. Come and feel all four.', actions: [ { label: 'Book an appointment', href: '/contact' } ] },
    ] },
    { slug: 'stone', title: 'Stone', summary: 'Sapphires, emeralds and old-cut diamonds, set in gold by hand.', cardImage: '/images/solenne-portrait.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Collections', href: '/services' }, { label: 'Stone' } ], title: 'Stone', text: 'Stones bought at source, set by hand in the same room they are drawn in.' },
      { type: 'split', eyebrow: 'The piece', title: 'The setting is half the piece.', body: ['A stone held in a cast setting looks fine for a year and then starts to move. Ours are set with hand tools, one prong at a time, and checked under a loupe before polishing.', 'We buy old-cut diamonds because they were cut for candlelight rather than a camera, and sapphires from Sri Lanka and Madagascar.'], bullets: ['Hand-set, checked under loupe', 'Certified above 0.5 ct', 'Old-cut diamonds available', 'Valuation document for insurance'], image: '/images/solenne-portrait.jpg', imageAlt: 'Gold jewellery worn' },
      { type: 'table', eyebrow: 'Details', title: 'Stone, in full.', head: ['', 'Detail'], rows: [ ['Stones', 'Sapphire, emerald, old-cut diamond'], ['Setting', 'Hand-set, four or six prong'], ['Certification', 'Above 0.5 ct'], ['Lead time', '4 – 6 weeks'], ['Price', 'From EGP 96,000'] ] },
      { type: 'cta', title: 'Bring your stone.', text: 'We will assess it and quote the setting on its own.', actions: [ { label: 'Book an appointment', href: '/contact' } ] },
    ] },
    { slug: 'bespoke', title: 'Bespoke', summary: 'A commission from a sketch, a stone you already own, or a piece to remake.', cardImage: '/images/solenne-boutique.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Collections', href: '/services' }, { label: 'Bespoke' } ], title: 'Bespoke', text: 'Commissions, remakes and stones brought in from elsewhere. Around forty a year.' },
      { type: 'split', eyebrow: 'The service', title: 'A drawing before a cutting burr.', body: ['Bespoke starts with a conversation and a pencil. We draw the piece at full size, you approve it, and only then does anyone touch metal.', 'We also remake inherited pieces: a grandmother\'s brooch into two rings, a broken chain into a bracelet. We will tell you honestly when a piece should be left alone.'], bullets: ['Full-size drawings', 'Fixed price before work starts', 'Stones assessed and documented', 'Photographs at each stage'], image: '/images/solenne-boutique.jpg', imageAlt: 'Boutique vitrine' },
      { type: 'table', eyebrow: 'Details', title: 'Bespoke, in full.', head: ['', 'Detail'], rows: [ ['Commission fee', 'None; work is quoted as one price'], ['Drawing rounds', 'Two, included'], ['Deposit', 'One third on approval'], ['Lead time', '5 – 8 weeks'], ['Price', 'Quoted per piece'] ] },
      { type: 'cta', title: 'Start with a sketch.', text: 'Send a photograph of what you have in mind, or of the piece you want remade.', actions: [ { label: 'Write to us', href: '/contact' } ] },
    ] },
  ],
  work: [
    { slug: 'inherited-brooch', title: 'A brooch, made into two rings', summary: 'An inherited diamond brooch turned into a signet and a pendant without recutting the stones.', cardImage: '/images/solenne-hero.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Pieces', href: '/work' }, { label: 'Inherited brooch' } ], title: 'A brooch, made into two rings', text: 'Eleven old-cut diamonds, a client who never wore brooches, and two sisters.' },
      { type: 'gallery', items: [ { src: '/images/solenne-hero.jpg', alt: 'Ring detail', span: 8 }, { src: '/images/solenne-atelier.jpg', alt: 'At the bench', span: 4 } ] },
      { type: 'prose', blocks: [ { type: 'h2', text: 'The problem' }, { type: 'p', text: 'The brooch was worth more as sentiment than as jewellery, and neither sister wore brooches. Melting it was never on the table.' }, { type: 'h2', text: 'The solution' }, { type: 'p', text: 'We kept every stone in its original cut and split them: seven into a signet, four into a pendant. The gold was reused for both settings, so the piece stayed one object in two parts.' }, { type: 'h2', text: 'The constraint' }, { type: 'p', text: 'Old-cut stones are not symmetrical. Each one had to be set individually, by eye, so the ring face reads as a cluster rather than a line.' } ] },
      { type: 'cta', title: 'Have something inherited?', text: 'Bring it in. We will tell you what can be done without losing what makes it yours.', actions: [ { label: 'Book an appointment', href: '/contact' } ] },
    ] },
    { slug: 'wedding-bands', title: 'Two bands, one bar of gold', summary: 'Wedding bands made from a single bar, so the two rings match in colour and age together.', cardImage: '/images/solenne-earrings.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Pieces', href: '/work' }, { label: 'Wedding bands' } ], title: 'Two bands, one bar of gold', text: 'A commission with one requirement: the two rings had to be the same gold.' },
      { type: 'gallery', items: [ { src: '/images/solenne-earrings.jpg', alt: 'Gold bands and hoops', span: 12 } ] },
      { type: 'prose', blocks: [ { type: 'h2', text: 'Why one bar' }, { type: 'p', text: 'Two rings made from different castings can differ by half a shade, which nobody notices until they are worn side by side for a year. We rolled both bands from one bar so the alloy is identical.' }, { type: 'h2', text: 'The finish' }, { type: 'p', text: 'One brushed, one polished, at the clients\' request. The brushed ring will polish itself over a decade and end up matching.' }, { type: 'h2', text: 'Timing' }, { type: 'p', text: 'Four weeks, which is faster than usual because the design needed no drawing rounds.' } ] },
      { type: 'cta', title: 'Planning wedding bands?', text: 'Come together, six weeks before the date.', actions: [ { label: 'Book an appointment', href: '/contact' } ] },
    ] },
    { slug: 'sapphire-reset', title: 'A sapphire, reset', summary: 'A 1970s ring with a tired setting, rebuilt around the same stone.', cardImage: '/images/solenne-portrait.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Pieces', href: '/work' }, { label: 'Sapphire reset' } ], title: 'A sapphire, reset', text: 'The stone was fine. The ring around it had been repaired three times.' },
      { type: 'gallery', items: [ { src: '/images/solenne-portrait.jpg', alt: 'Stone set in gold', span: 12 } ] },
      { type: 'prose', blocks: [ { type: 'h2', text: 'Assessment' }, { type: 'p', text: 'The sapphire was unheated Ceylon, 3.1 carats, and worth more than the ring. The setting had been resized twice and the prongs had been retipped with a different alloy.' }, { type: 'h2', text: 'Rebuild' }, { type: 'p', text: 'We cut the stone out, made a new six-prong setting in matching 18k, and reused the old gold in the shank. The client kept the original ring\'s profile.' }, { type: 'h2', text: 'Result' }, { type: 'p', text: 'The stone sits 1.5 mm lower than before, which means it catches less on clothing and looks larger on the hand.' } ] },
      { type: 'cta', title: 'Have a stone in an old setting?', text: 'Bring it in for an assessment before you decide to repair or rebuild.', actions: [ { label: 'Book an appointment', href: '/contact' } ] },
    ] },
  ],
  posts: [
    { slug: 'what-18k-means', title: 'What 18k actually means', date: '14 November 2026', excerpt: 'Karat, colour and hardness: why fine jewellery settles on 18k, and what changes when it does not.', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Journal', href: '/journal' }, { label: '18k' } ], title: 'What 18k actually means', text: 'By the bench · 14 November 2026 · 4 minute read' },
      { type: 'prose', blocks: [ { type: 'p', text: 'Karat is a ratio: 18k is 75% gold, with the rest alloyed for hardness and colour. The number is not a quality grade, it is a compromise.' }, { type: 'h2', text: 'Why not 22k' }, { type: 'p', text: '22k is softer than a fingernail can mark and too soft to hold a prong. It is beautiful for bangles and hopeless for settings.' }, { type: 'h2', text: 'Why not 14k' }, { type: 'p', text: '14k is harder and cheaper, and it wears to a duller colour over years because the alloy is a larger share of the surface. For pieces meant to be handed on, 18k is the better trade.' }, { type: 'quote', text: 'Karat is not how much gold you have. It is how much gold you can wear.' } ] },
      { type: 'cta', title: 'Ask about a piece.', text: 'We will tell you what metal suits the design and why.', actions: [ { label: 'Contact us', href: '/contact' } ] },
    ] },
    { slug: 'sizing-matters', title: 'Why sizing matters more than carat', date: '3 October 2026', excerpt: 'A ring that does not fit will not be worn, whatever the stone. How we size, and why we resize for free.', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Journal', href: '/journal' }, { label: 'Sizing' } ], title: 'Why sizing matters more than carat', text: 'By the bench · 3 October 2026 · 3 minute read' },
      { type: 'prose', blocks: [ { type: 'p', text: 'The most common reason a fine ring sits in a drawer is that it is half a size wrong. Fingers change with season, weight and temperature.' }, { type: 'h2', text: 'How we measure' }, { type: 'p', text: 'At the appointment, at room temperature, at the end of the day. Never from another ring, and never from a string.' }, { type: 'h2', text: 'Free resizing, for life' }, { type: 'p', text: 'It costs us an hour and it means the piece gets worn. Signets can go up two sizes; chains and stones are unaffected.' } ] },
      { type: 'cta', title: 'Get measured.', text: 'Fifteen minutes at the bench, no appointment needed on weekdays.', actions: [ { label: 'Visit the atelier', href: '/contact' } ] },
    ] },
    { slug: 'buying-a-stone', title: 'Buying a stone you will keep', date: '22 August 2026', excerpt: 'Certificate, cut, colour and the one thing most buyers forget: how it looks in daylight rather than a shop light.', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Journal', href: '/journal' }, { label: 'Stones' } ], title: 'Buying a stone you will keep', text: 'By the bench · 22 August 2026 · 5 minute read' },
      { type: 'prose', blocks: [ { type: 'p', text: 'A certificate tells you a stone\'s grades. It does not tell you whether it looks good, which is a separate question and the one that matters after a year.' }, { type: 'h2', text: 'Daylight, not shop light' }, { type: 'p', text: 'Jewellery shops are lit to flatter. Ask to take the stone to a window. If a seller will not let you, that is your answer.' }, { type: 'h2', text: 'Cut before colour' }, { type: 'p', text: 'A well-cut stone with a slightly lower colour grade will out-sparkle a badly cut one with a better certificate, and cost less.' }, { type: 'h2', text: 'The forgotten thing' }, { type: 'p', text: 'The setting. A stone you love in a setting you dislike is a stone in a drawer. Budget for both.' } ] },
      { type: 'cta', title: 'See stones in daylight.', text: 'Appointments are held in a room with a north window, on purpose.', actions: [ { label: 'Book an appointment', href: '/contact' } ] },
    ] },
  ],
};

export default site;
