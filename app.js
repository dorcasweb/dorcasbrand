/* ---------- Links: fill these in. Empty ones are hidden from the page. ---------- */
const SITE = {
  email: 'dorcastiti081@gmail.com',
  linkedin: 'https://www.linkedin.com/in/dorcas-oni/',
  instagram: 'https://instagram.com/techiedorcas/',
  upwork: 'https://www.upwork.com/freelancers/~011b13b7426bd68f45',
  peopleperhour: 'https://www.peopleperhour.com/freelancer/marketing-seo/dorcas-oni-email-marketing-expert-social-zznaxzvx',
  facebook: '',      // your Facebook page or profile URL
  booking: 'https://cal.com/titlopedorcas/30min'
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const html = (el, h) => { el.innerHTML = h; };
const portrait = (cls = '') => `<div class="portrait ${cls}"><img src="img/dorcas.jpg" alt="Portrait of Dorcas Oni" width="560" height="700" loading="lazy"></div>`;

const CERTS = ['Klaviyo Strategist', 'Klaviyo Practitioner', 'Klaviyo Deliverability', 'Klaviyo SMS Strategy', 'HubSpot Email Marketing', 'HubSpot Inbound', 'HubSpot Content Marketing'];
const PLATFORMS = ['Klaviyo', 'HubSpot', 'GoHighLevel', 'ConvertKit', 'Mailchimp', 'ActiveCampaign', 'Drip', 'Omnisend', 'MailerLite', 'Brevo', 'Beehiiv', 'Keap', 'Kajabi', 'Shopify', 'WooCommerce', 'WordPress'];
const SHARED_ABOUT = 'I have completed 150 jobs on Upwork, and I have been the email template designer for Ecom Luxx, a Shopify development and digital marketing agency, since August 2024.';

const CASES = [{"slug": "education-brand-email-revenue", "n": "01", "niche": "Education ecommerce brand", "focus": "Email retention", "viz": "bars", "bg": "#0F4C3A", "title": "An education brand’s monthly email revenue went from $40K to $91K in 90 days.", "short": "An education brand’s monthly email revenue went from $40K to $91K in 90 days.", "tags": ["Segmentation", "Plain-text emails", "A/B testing"], "stats": [["$91K", "monthly email revenue, up from $40K"], ["61%", "open rate, up from 38%"]], "headline": "From $40K to $91K a month <em>in 90 days.</em>", "kicker": "Education ecommerce brand · Email marketing", "intro": "The brand helps teachers, para-professionals and parents teach mathematics in a fun, engaging and effective way, through online courses, printed books and a growing community. The product was strong and the audience was loyal, but email had stalled.", "challenge": ["Low open rates. Only 38% of subscribers were opening emails.", "Weak engagement. Subscribers were not clicking, replying or acting.", "Flat sales. Monthly email revenue was stuck at $40,000 with no clear path to growth."], "rootcause": "The root cause was one list and one message: no personalisation, no segmentation, no testing, and design-heavy templates that felt corporate and impersonal.", "did": [["Valuable content over constant promotion", "Educational emails went out twice a week with practical tips on making maths fun. Giving value first built trust and positioned the brand as the go-to expert rather than a seller. Open rates climbed because the content was worth opening, and promotion became a natural next step instead of an interruption."], ["Segmentation by behaviour", "Subscribers were split by behaviour and purchase history. Course buyers received advanced tips and complementary recommendations, browsers received introductory offers and social proof, and inactive subscribers were re-engaged with high-value free content."], ["A/B testing: plain text won", "Designed, template-heavy emails were tested against simple plain-text emails that read like a personal note. Plain text won decisively. Teachers and parents wanted authenticity, not polish, and less friction meant higher click-through and more action."]], "results": [["$40K to $91K", "monthly email revenue, more than double"], ["38% to 61%", "open rate, up 23 points"], ["127%", "overall sales growth"], ["90 days", "from strategy to measurable results"]], "takes": ["Personalisation works. Tailored emails consistently beat generic blasts.", "Less is more. For this audience, plain text beat designed templates because people wanted a conversation, not a brochure.", "Segmentation drives results. The right message to the right person at the right time is the foundation."]}, {"slug": "dtc-bag-launch-revenue", "n": "02", "niche": "Emerging bag brand", "focus": "Pre-launch campaign", "viz": "ring", "bg": "#E8553D", "title": "71% of a bag launch’s revenue came from email.", "short": "71% of a bag launch’s revenue came from email.", "tags": ["Email and SMS", "Countdown page", "Launch"], "stats": [["71%", "of launch revenue came from email"], ["$6,783", "from email, vs $2,717 from other channels"]], "headline": "71% of launch revenue <em>came from email.</em>", "kicker": "Emerging bag brand · Email, SMS and website", "intro": "An emerging ecommerce brand was preparing to launch its signature bag with a small but dedicated list and no earlier launch to learn from. The aim was to drive anticipation, engagement and early sales.", "challenge": ["A small list. The launch was going to a list of roughly 800 subscribers.", "No historical data. There were no previous launch benchmarks to guide the strategy.", "The risk of a cold launch. The audience had to be warmed up before launch day to avoid low engagement.", "Heavy reliance on owned channels. Email and SMS were the main ways to reach customers and sell."], "rootcause": "", "did": [["A journey instead of an announcement", "Rather than simply announcing a launch date, the campaign guided subscribers through a product journey: storytelling before selling, visual-first communication, and gradual engagement that moved people from curiosity to interest to readiness to buy. Email, SMS and the website were all aligned around one story."], ["A sequenced email and SMS pre-launch", "A carefully sequenced set of emails and texts primed subscribers with high-quality visuals from multiple angles, colour variations, aspirational lifestyle shots, short videos showing features and craftsmanship, and exclusive behind-the-scenes content on how the bag is made. This built emotional connection and trust before launch."], ["A dedicated countdown landing page", "The website was supported by a countdown landing page with immersive product videos, lifestyle imagery, visual previews of the design details, and a prominent email sign-up call to action."]], "results": [["71%", "of launch revenue came from email"], ["$6,783", "email revenue at launch, vs $2,717 from other channels"], ["800 to 3,000", "subscribers by launch"]], "takes": ["Consistent pre-launch communication built familiarity and trust over time.", "Visual storytelling let subscribers vividly imagine owning the product.", "Aligning email, SMS and the website delivered one seamless experience."], "related": "dtc-bag-launch-list-growth"}, {"slug": "dtc-bag-launch-list-growth", "n": "03", "niche": "Emerging bag brand", "focus": "List growth", "viz": "growth", "bg": "#1B1A17", "title": "An email list that grew 275% in two weeks, before launch day.", "short": "An email list that grew 275% in two weeks, before launch.", "tags": ["Referral program", "Social media", "Behind the scenes"], "stats": [["275%", "email list growth"], ["800 to 3,000", "subscribers in two weeks"]], "headline": "A list that grew 275% <em>before launch day.</em>", "kicker": "Emerging bag brand · Pre-launch list growth", "intro": "Before the same launch, the brand had about 800 subscribers. The goal was to grow that list as much as possible so the launch would not be a cold one, and to make people follow the brand rather than just seeing a product appear.", "challenge": ["A small starting list of roughly 800 subscribers.", "No earlier launch to learn from.", "A short window. Growth had to happen across a two-week pre-launch period."], "rootcause": "", "did": [["Building anticipation in public", "Social media was used to bring people along for the whole journey. Stories were shared throughout, including the design work in progress and, once production began, pictures of the bag being made in the factory. People followed the brand because they were watching something being built, instead of a new product simply dropping."], ["An email referral program", "Subscribers were invited by email to refer others to sign up. Each referral earned points, and the points built up into discounts. This turned the existing list into a way of growing the list."], ["A countdown landing page with a clear sign-up", "A dedicated countdown page, with product videos, lifestyle imagery, design previews and a prominent email sign-up, gave all the social attention one place to land and join the list."]], "results": [["275%", "email list growth"], ["800 to 3,000", "subscribers across the two-week pre-launch window"]], "takes": ["Behind-the-scenes content created emotional investment in the craftsmanship, so people wanted to be on the list.", "A referral program that rewards sharing turns subscribers into a growth channel.", "Giving people a story to follow makes a launch feel like an event they are part of."], "related": "dtc-bag-launch-revenue"}];
const BLOG = [{"slug": "klaviyo-abandoned-cart-flow", "title": "Klaviyo Abandoned Cart Flow: How to Set It Up and What to Send", "date": "12 December 2026", "min": 3, "desc": "A practical guide to building an abandoned cart flow in Klaviyo: the trigger, timing, filters, what each email should say, and how to test it.", "cat": "Klaviyo flows"}, {"slug": "welcome-email-series", "title": "The Welcome Email Series: What to Send in the First 7 Days", "date": "9 December 2026", "min": 2, "desc": "What a good welcome email series looks like for an ecommerce brand: how many emails to send, when to send them, and what each one should say.", "cat": "Email strategy"}, {"slug": "spf-dkim-dmarc-for-ecommerce-email", "title": "SPF, DKIM and DMARC for Ecommerce Email: A Plain-English Setup Guide", "date": "6 December 2026", "min": 2, "desc": "What SPF, DKIM and DMARC are, why they matter for getting your marketing emails into the inbox, and how to set them up for your brand.", "cat": "Deliverability"}, {"slug": "promotional-email-design-rules", "title": "Promotional Email Design: 8 Layout Rules That Help Emails Get Clicked", "date": "3 December 2026", "min": 2, "desc": "Eight practical layout rules for promotional emails: hierarchy, one clear call to action, mobile width, image use, alt text and more.", "cat": "Email design"}];
const AUTOS = [{"slug": "certificates-gohighlevel-zapier", "n": "A1", "tags": ["GoHighLevel", "Zapier", "Google Slides", "Gmail"], "short": "Personalised certificates, sent automatically for every course.", "status": "Delivered", "niche": "Training academy for organisations and individuals", "problem": "People and organisations bought different courses, and every course needed its own certificate.", "flow": ["Course completed", "Webhook", "Zapier", "Google Slides", "Gmail"]}, {"slug": "genetics-quiz-hubspot-leads", "n": "A2", "tags": ["HubSpot", "WordPress", "Lead scoring", "Email flows"], "short": "A genetics quiz that brings in organic leads and sorts them for follow-up.", "status": "In progress", "niche": "Genomics company", "problem": "The company relied on Meta ads for leads, but its ad accounts were being blocked.", "flow": ["Quiz pop-up", "HubSpot quiz", "High or low risk", "Two email series"]}];
const REV_CONAL = { q: 'Dorcas has been such a great help and addition to our team. She has proved her abilities in designing and constructing beautiful Klaviyo emails, flows, and campaigns.', who: 'Conal', role: 'Ecom Luxx, digital marketing and Shopify development agency (Upwork review)' };
const REV_OTHERS = [
  { q: 'Dorcas is a pleasure to work with. Quick, efficient and professional. Highly recommend!', who: 'Upwork client', role: 'Email campaign setup project' },
  { q: 'Dorcas performed the work well and delivered on time.', who: 'Upwork client', role: 'Ecommerce marketing project' },
  { q: 'I enjoyed working with Dorcas. She is skilled and knowledgable with creating a newsletter and sequence in convertkit.', who: 'Upwork client', role: 'Newsletter design and management' }
];
const FAQ_COMMON = [
  { q: 'Which platforms do you work in?', a: 'Klaviyo is my home base. I also work in HubSpot, Mailchimp, ActiveCampaign, ConvertKit, Drip, Omnisend, GoHighLevel, MailerLite, Brevo, Beehiiv, Keap and Kajabi, and I connect them to Shopify, WooCommerce and WordPress stores and sites.' },
  { q: 'How fast can you deliver?', a: 'Individual emails and campaign builds take 48 to 72 hours, counted from a complete brief and platform access. Flows, segmentation and reporting get a delivery date agreed when we scope them. Rush delivery is possible. Ask me when we talk.' },
  { q: 'Can we start with a small project?', a: 'Yes. Many clients begin with one email or one flow, then extend once they are happy.' }
];
const FAQ = {
  brands: [
    { q: 'How much does it cost?', a: 'Every project is scoped after a short conversation, so the price fits the work. Message me or book a free call and I will give you a clear quote.' },
    FAQ_COMMON[1], FAQ_COMMON[0],
    { q: 'Do you write the copy too?', a: 'I can design around your copy or write it with you. We agree this when we scope the project.' },
    { q: 'How many revisions do I get?', a: 'Revision rounds are agreed when we scope the project, so there are no surprises.' },
    FAQ_COMMON[2]
  ],
  agencies: [
    { q: 'Will you contact our clients?', a: 'Only if you want me to. I work through you, and I am glad to sign a non-solicitation clause.' },
    { q: 'Can you work under an NDA?', a: 'Yes. Send yours and I will sign it before I see any client material.' },
    FAQ_COMMON[0], FAQ_COMMON[1],
    { q: 'Can we start with a small test project?', a: 'Yes. Many agencies begin with one flow or a few campaign emails, then extend once they are happy.' },
    { q: 'What do you need from us to start?', a: 'Brand guidelines or the client site, copy or copy direction, platform access and the deadline. I ask for anything else myself.' }
  ]
};

/* ---------- Gallery data ---------- */
const EMAILS = [
  ['Newsletter', 'Food and drink', 'The Aurum Edit, issue 12', 'Aurum Table', 'aurum-newsletter'],
  ['Promotion', 'Baby and kids', 'Size-up campaign: the next size, made for them', 'Odevie Geneve', 'odevie-next-size'],
  ['Welcome', 'Fashion', 'Welcome to the VIP Club', 'Roast & Rep', 'vip-welcome'],
  ['Welcome', 'Health and wellness', 'Welcome to PuraU', 'PuraU', 'purau-welcome'],
  ['Welcome', 'Sports and outdoors', 'Welcome to Living In Sunshine', 'Living In Sunshine', 'liss-welcome'],
  ['Launch', 'Tech and auto', 'New website is live', 'NanoHex', 'nanohex-live'],
  ['Welcome', 'Tech and auto', 'Precision built since 2001', 'Rennline', 'rennline-process'],
  ['Promotion', 'Baby and kids', 'Size-up campaign: because they do not stay little', 'Odevie Geneve', 'odevie-size-up'],
  ['Welcome', 'Fashion', 'Our story: built for early mornings', 'Roast & Rep', 'welcome-story'],
  ['Welcome', 'Health and wellness', 'Welcome from the founders', 'PuraU', 'purau-founders'],
  ['Launch', 'Tech and auto', 'Website launch waitlist', 'NanoHex', 'nanohex-waitlist'],
  ['Welcome', 'Tech and auto', 'Welcome series: for enthusiasts, by enthusiasts', 'Rennline', 'rennline-series'],
  ['Abandoned cart', 'Baby and kids', 'Some things are worth a second look', 'Odevie Geneve', 'odevie-second-look'],
  ['Welcome', 'Fashion', 'Last call: your welcome gift ends soon', 'Roast & Rep', 'welcome-last-call'],
  ['Welcome', 'Health and wellness', 'Last chance to claim your discount', 'PuraU', 'purau-last-chance'],
  ['Promotion', 'Baby and kids', 'Christmas: the gift of comfort', 'Odevie Geneve', 'odevie-xmas-gift'],
  ['Abandoned cart', 'Fashion', 'Forgot something?', 'Roast & Rep', 'cart-forgot'],
  ['Newsletter', 'Health and wellness', '5 signs you need a detox and cleanse', 'PuraU', 'purau-detox'],
  ['Promotion', 'Baby and kids', 'Christmas: meet London', 'Odevie Geneve', 'odevie-xmas-london'],
  ['Abandoned cart', 'Fashion', 'Still thinking it over?', 'Roast & Rep', 'cart-still-thinking'],
  ['Abandoned cart', 'Fashion', 'Last chance discount', 'Roast & Rep', 'cart-last-chance'],
  ['Promotion', 'Fashion', 'Black Friday sale launch', 'Roast & Rep', 'bf-launch'],
  ['Promotion', 'Fashion', 'Black Friday final hours', 'Roast & Rep', 'bf-final-hours'],
  ['Promotion', 'Fashion', 'Cyber Monday', 'Roast & Rep', 'cyber-monday'],
  ['Promotion', 'Fashion', "Father's Day gift guide", 'Roast & Rep', 'fathers-day'],
  ['Promotion', 'Fashion', 'Build your wishlist', 'Roast & Rep', 'vip-wishlist'],
  ['Launch', 'Fashion', 'VIP early access teaser', 'Roast & Rep', 'vip-teaser'],
  ['Launch', 'Fashion', 'VIP doors are open', 'Roast & Rep', 'vip-doors-open']
].map(([type, niche, head, brand, img]) => ({ type, niche, head, brand, img }));
const TYPES = ['All', 'Welcome', 'Abandoned cart', 'Promotion', 'Launch', 'Newsletter'];
const NICHES = ['All', 'Fashion', 'Baby and kids', 'Health and wellness', 'Food and drink', 'Sports and outdoors', 'Tech and auto'];

/* ---------- Flow data ---------- */
const F = (group, name, tag, trigger, steps, note) => ({ group, name, tag, trigger, steps, note });
const FLOWS_TYPE = [
  { group: 'Abandoned cart', name: 'Abandoned cart: three emails and three texts', tag: 'Klaviyo', img: 'img/flow-klaviyo-abandoned-sms.webp', steps: [], note: 'Starts an hour after checkout begins, then alternates emails and SMS over three days, with UTM tracking and quiet hours on the texts.' },
  { group: 'Abandoned cart', name: 'Abandoned cart from add-to-cart', tag: 'Klaviyo', img: 'img/flow-klaviyo-abandoned-cart.webp', steps: [], note: 'Three emails over two days, starting four hours after a product is added to the cart, with the last one timed for 8:15 AM.' },
  { group: 'Welcome', name: 'Welcome flow with conditional splits', tag: 'Klaviyo', img: 'img/flow-klaviyo-welcome-split.webp', steps: [], note: 'Splits subscribers by a profile property, then sends a welcome series spaced with time delays.' },
  { group: 'Welcome', name: 'Welcome and sales flow', tag: 'Klaviyo', img: 'img/flow-klaviyo-sales.webp', steps: [], note: 'A 16-email flow that branches on opens, clicks and checkout activity, with upsells and a discount path.' },
  { group: 'Post-purchase', name: 'Post-purchase flow', tag: 'Klaviyo', img: 'img/flow-klaviyo-post-purchase.webp', steps: [], note: 'Splits repeat and first-time customers, checks fulfilment, then sends thank-you, feedback and shop-again emails.' },
  F('Welcome', 'Welcome flow', 'Beauty', 'Someone signs up to your list', [['Day 0', 'Welcome and brand story'], ['Day 2', 'Bestsellers'], ['Day 4', 'Skin quiz and first-order offer']], 'Turns new subscribers into first-time buyers.'),
  F('Welcome', 'Welcome flow', 'Jewellery', 'Someone signs up to your list', [['Day 0', 'Welcome and our story'], ['Day 2', 'Bestsellers'], ['Day 4', 'Gifting guide and offer']], 'Builds trust before the first purchase.'),
  F('Abandoned cart', 'Abandoned cart flow', 'Fashion', 'Someone starts checkout but does not buy', [['1 hour later', 'Friendly reminder'], ['Day 1', 'Sizing and returns answered'], ['Day 2', 'Small incentive']], 'Brings back shoppers who left before checkout.'),
  F('Abandoned cart', 'Abandoned cart flow', 'Food and drink', 'Someone starts checkout but does not buy', [['1 hour later', 'Friendly reminder'], ['Day 1', 'Customer reviews'], ['Day 2', 'Free shipping nudge']], 'Recovers orders with proof and a nudge.'),
  F('Post-purchase', 'Post-purchase flow', 'Beauty', 'Someone places an order', [['Day 0', 'Thank you'], ['On delivery', 'How to use it'], ['Delivery + 7 days', 'Review request'], ['Delivery + 45 days', 'Replenishment reminder']], 'Builds repeat purchase and reviews.'),
  F('Post-purchase', 'Post-purchase flow', 'Health and wellness', 'Someone places an order', [['Day 0', 'Thank you'], ['On delivery', 'Getting started guide'], ['Delivery + 7 days', 'Review request'], ['Delivery + 14 days', 'Cross-sell']], 'Helps customers get results and come back.'),
  F('Win-back', 'Win-back flow', 'Fashion', 'A customer has not bought in 90 days', [['Day 90', 'We miss you'], ['Day 95', 'New arrivals'], ['Day 100', 'Last-chance offer']], 'Re-engages customers who went quiet.'),
  F('Win-back', 'Win-back flow', 'Jewellery', 'A customer has not bought in 120 days', [['Day 120', 'Something new'], ['Day 125', 'Gift reminder'], ['Day 130', 'Last-chance offer']], 'Wins back past buyers around gifting moments.')
];
const FLOW_FILTER_TYPE = ['All', 'Welcome', 'Abandoned cart', 'Post-purchase', 'Win-back'];
const RF = (group, name, img, note) => ({ group, name, tag: group, img: 'img/' + img, steps: [], note });
const FLOWS_PLAT = [
  RF('Klaviyo', 'Abandoned cart: emails and SMS', 'flow-klaviyo-abandoned-sms.webp', 'Starts an hour after checkout begins, then alternates three emails and three texts over three days, with UTM tracking and quiet hours.'),
  RF('Klaviyo', 'Abandoned cart from add-to-cart', 'flow-klaviyo-abandoned-cart.webp', 'Three emails over two days, starting four hours after a product is added to the cart.'),
  RF('Klaviyo', 'Welcome flow with conditional splits', 'flow-klaviyo-welcome-split.webp', 'Splits subscribers by a profile property, then sends a welcome series spaced with time delays.'),
  RF('Klaviyo', 'Post-purchase flow', 'flow-klaviyo-post-purchase.webp', 'Splits repeat and first-time customers, checks the order was fulfilled, then sends thank-you, feedback and shop-again emails.'),
  RF('Klaviyo', 'Lead nurture with a regional split', 'flow-klaviyo-nurture.webp', 'A six-email nurture that splits by region part-way through and ends with an event invitation.'),
  RF('Klaviyo', 'Welcome and sales flow', 'flow-klaviyo-sales.webp', 'A 16-email flow that branches on opens, clicks and checkout activity, with purchase tags, upsells and a discount path.'),
  RF('HubSpot', 'Data hygiene: assign lead', 'hubspot-flow.webp', 'A real workflow from my work, with client details blurred. Keeps every lead owned by the right person.'),
  RF('GoHighLevel', 'Appointment confirmation and reminders', 'flow-ghl-appointment.webp', 'Moves the opportunity to booked, confirms by email, then reminds by email and SMS at 24 hours, 1 hour and 10 minutes before.'),
  RF('GoHighLevel', 'Course access by purchase', 'flow-ghl-course-access.webp', 'Routes each form submission by the course bought, grants membership, tags the contact and sends an SMS and an internal alert.'),
  RF('GoHighLevel', 'Manual student enrolment', 'flow-ghl-enrol.webp', 'Adds students to the right course from an internal form: grants access, tags them, updates the opportunity and sends an SMS.'),
  RF('GoHighLevel', 'Course certification', 'flow-ghl-certification.webp', 'When a product is completed, passes the course and fires the right webhook for each course.'),
  RF('ConvertKit', 'Tag-based automation', 'flow-convertkit-tags.webp', 'Welcomes new subscribers, branches on interest and referral tags and spaces the emails with delays.'),
  RF('ConvertKit', 'Freebie to newsletter sequence', 'flow-convertkit-freebie.webp', 'Delivers a freebie, tags new subscribers, then moves them into a newsletter sequence on two-week delays.'),
  RF('Mailchimp', 'Tag-based customer journey', 'flow-mailchimp-journey.webp', 'Starts when a tag is added, then branches on landing page activity to send an email or add a tag.'),
  RF('ActiveCampaign', 'Form opt-in follow-up', 'flow-ac-form.webp', 'Sends a service email after a form opt-in, waits, then branches on whether the contact clicked a link, with a second follow-up for those who did not.'),
  RF('ActiveCampaign', 'Client hook email automation', 'flow-ac-hook.webp', 'Starts when a contact reads an email, subscribes them to the master list and adds a contact note.'),
  RF('ActiveCampaign', 'Birthday reminder', 'flow-ac-birthday.webp', 'Triggers two days before a contact\'s birth date, waits until 7am New York time, then notifies the team.')
];
const FLOW_FILTER_PLAT = ['Klaviyo', 'HubSpot', 'GoHighLevel', 'ConvertKit', 'Mailchimp', 'ActiveCampaign'];
const stepClass = (t, i) => i === 0 ? 's0' : /^Wait/.test(t) ? 's2' : /offer|incentive|Last-chance|free shipping/i.test(t) ? 's3' : 's1';

/* ---------- Renderers ---------- */
const card = (t, d) => `<div class="card"><h3>${t}</h3><p>${d}</p></div>`;
const chips = (arr) => arr.map((c) => `<span class="chip">${c}</span>`).join('');
const rev = (r) => `<figure class="rev"><div class="st">5.0 &#9733;&#9733;&#9733;&#9733;&#9733;</div><blockquote>&ldquo;${r.q}&rdquo;</blockquote><figcaption><strong>${r.who}</strong><br><span style="opacity:.75">${r.role}</span></figcaption></figure>`;
const pstep = (s, n) => `<div class="pstep"><i>${n + 1}</i><div><strong>${s[0]}</strong><p>${s[1]}</p></div></div>`;
const faqHtml = (arr) => arr.map((f) => `<details><summary>${f.q}</summary><div class="a">${f.a}</div></details>`).join('');
const TOOLS = ['Klaviyo', 'HubSpot', 'GoHighLevel', 'ConvertKit', 'Mailchimp', 'ActiveCampaign', 'Drip', 'Omnisend', 'MailerLite', 'Brevo', 'Beehiiv', 'Keap', 'Kajabi', 'Shopify', 'WooCommerce', 'WordPress'];
const aboutHtml = (agency) => `<div class="eyebrow ab-top">About me</div>
<h2 class="ab-h">The person behind <em>the emails.</em></h2>
<div class="bento">
 <div class="b-card b-txt"><div class="eyebrow">Hey there</div><h3>I'm Titilope Dorcas Oni. Many people call me Dorcas.</h3>
  <p>${agency ? 'Agencies bring me in when their design team is stretched or a client needs email done properly. I design in Figma, build in the client platform, and hand back tested, on-brand work you can schedule.' : 'I am an email marketer and designer. I design the emails and build the automations behind them, in Klaviyo and the other platforms your team already uses.'}</p>
  <p>${SHARED_ABOUT} Today I work remotely with ecommerce brands and agencies, wherever they are based.</p></div>
 <div class="b-photo"><img src="img/dorcas-about.jpg" alt="Titilope Dorcas Oni" width="640" height="800" loading="lazy"><span class="rw"><i></i>Remote &middot; Worldwide</span></div>
 <div class="b-stats"><div class="s"><b data-count="6" data-suffix="+">6+</b><span>years designing and building for email</span></div><div class="s"><b data-count="150">150</b><span>Upwork jobs completed</span></div><div class="s"><b data-count="100" data-suffix="%">100%</b><span>Job Success Score on Upwork</span></div><div class="s"><b data-count="7">7</b><span>certifications, 4 from Klaviyo and 3 from HubSpot</span></div></div>
 <div class="b-cta"><div class="eyebrow">Work with me</div><p>Not sure where to start? The first call is free, and there is no pressure.</p><a class="btn" href="https://cal.com/titlopedorcas/30min" target="_blank" rel="noopener">Book a free call <span class="go">&#8599;</span></a></div>
 <div class="b-tools"><div class="eyebrow">What I build with</div><h3>The right platform for your team, not mine.</h3><div class="tg">${TOOLS.map((t) => `<span>${t}</span>`).join('')}</div></div>
 <div class="b-cred"><div class="eyebrow">Credentials</div>${CERTS.map((c) => `<div class="cr"><b>${c}</b><small>Certified</small></div>`).join('')}</div>
</div>`;

function talkBtns() {
  const b = [`<a class="btn coral" href="mailto:${SITE.email}">Email me</a>`];
  b.push(`<a class="btn light" href="https://cal.com/titlopedorcas/30min" target="_blank" rel="noopener">Book a free call</a>`);
  return b.join('');
}
function hireHtml() {
  const ch = [
    ['Upwork', 'Hire through the platform', SITE.upwork],
    ['PeoplePerHour', 'Hire through the platform', SITE.peopleperhour],
    ['LinkedIn', 'Message or connect', SITE.linkedin],
    ['Email', SITE.email, 'mailto:' + SITE.email],
    ['Facebook', 'Send me a message', SITE.facebook],
    ['Instagram', '@techiedorcas', SITE.instagram]
  ].filter((c) => c[2]).map((c) => `<a href="${c[2]}"><strong>${c[0]}</strong><small>${c[1]}</small></a>`).join('');
  const bookBtn = SITE.booking
    ? `<a class="btn coral" href="${SITE.booking}" target="_blank" rel="noopener">Choose a time <span class="ar">&rarr;</span></a>`
    : `<a class="btn coral" href="mailto:${SITE.email}?subject=Free%20intro%20call">Email me to book <span class="ar">&rarr;</span></a>`;
  return `<div class="hire"><div><div class="head">${portrait()}<div class="eyebrow">Hire me</div></div><h2 class="h2" style="font-size:clamp(28px,4vw,40px)">Hire me wherever you are most comfortable.</h2><p>Pick the channel you already use. Every route reaches me directly, and I reply as soon as I can.</p><div class="ch">${ch}</div></div><div class="book"><div class="eyebrow" style="color:var(--butter)">Book a call directly</div><h3>Free 30-minute intro call</h3><p>Tell me about your project and I will tell you honestly how I can help. No pitch.</p>${bookBtn}<p style="font-size:14px;opacity:.8">Prefer email? Write to ${SITE.email}.</p></div></div>`;
}

const R = {
  about: () => aboutHtml(false),
  'about-agencies': () => aboutHtml(true),
  platforms: () => chips(PLATFORMS),
  'platforms-label': () => `<strong style="font-size:13px;letter-spacing:.08em;text-transform:uppercase;align-self:center;margin-right:6px">Platforms</strong>` + chips(PLATFORMS),
  'cases-stack': () => CASES.map((c) => {
    const v = { bars: `<div class="vz bars"><div class="bp"><div class="bb"><div class="bar" style="--h:44%"><b>$40K</b></div><div class="bar hi" style="--h:100%"><b>$91K</b></div></div><span>Monthly email revenue</span></div><div class="bp"><div class="bb"><div class="bar" style="--h:62%"><b>38%</b></div><div class="bar hi" style="--h:100%"><b>61%</b></div></div><span>Open rate</span></div></div>`,
      ring: `<div class="vz ring"><div class="rg" style="--p:71"><b>71%</b></div><span>of launch revenue came from email</span></div>`,
      growth: `<div class="vz growth"><div class="gb"><div class="bar" style="--h:27%"><b>Before</b></div><div class="bar hi" style="--h:100%"><b>+275%</b></div></div><span>Email list, in two weeks</span></div>` }[c.viz];
    return `<a class="pc" href="case-${c.slug}.html" data-cursor="Read" style="--bg:${c.bg}"><div class="l"><div class="meta">${c.n} / ${c.niche} &middot; ${c.focus}</div><h3>${c.short}</h3><div class="tags">${c.tags.map((t) => `<span>${t}</span>`).join('')}</div><div class="nums">${c.stats.map((x) => `<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div><span class="more">Read the case study <i>&#8599;</i></span></div><div class="r">${v}</div></a>`;
  }).join(''),
  blog: () => BLOG.slice(0, 3).map((p) => `<a class="bc" href="post-${p.slug}.html" data-cursor="Read"><div class="cv"><img src="img/blog-${p.slug}.svg" alt="" width="800" height="500" loading="lazy"></div><div class="bd"><div class="bm">${p.date} &middot; ${p.min} min read</div><h3>${p.title}</h3><p>${p.desc}</p><span class="rl">Read the article &#8599;</span></div></a>`).join(''),
  cases: () => CASES.map((c) => `<article class="case"><div class="k">${c.k}</div><div class="big">${c.big}</div><strong>${c.m}</strong><p style="font-size:15px;opacity:.9">${c.d}</p></article>`).join(''),
  reviews: () => [REV_CONAL, REV_OTHERS[0]].map(rev).join(''),
  'reviews-agencies': () => REV_OTHERS.map(rev).join(''),
  services: () => [
    ['Email marketing audit', 'Account analysis and recommendations: what is working, what is leaking revenue, and what to fix first.'],
    ['Lifecycle automation', 'Welcome, abandonment, post-purchase and retention flows that earn while you sleep.'],
    ['Campaign management', 'Strategy, copywriting, design and scheduling for promotions, launches and newsletters.'],
    ['CRM and segmentation', 'Customer tagging, segmentation and lead nurturing, so each message goes to the right people.'],
    ['Deliverability', 'Authentication, list hygiene and account health, so your emails reach the inbox.'],
    ['Ongoing retention management', 'Monthly strategy, reporting, testing and optimisation, run for you.']
  ].map((s) => card(s[0], s[1])).join(''),
  audit: () => `<div class="ad free"><span class="tg">Free</span><h3>Initial email marketing review</h3><p>A short written review of your current setup, with the first things I would fix.</p><ul><li>Your existing email flows</li><li>How you collect subscribers</li><li>The biggest missed retention opportunity I can spot</li></ul><a class="btn coral" href="mailto:${SITE.email}?subject=Free%20email%20review%20request">Request a free review <span class="ar">&rarr;</span></a></div><div class="ad paid"><span class="tg">Paid</span><h3>Comprehensive account audit</h3><p>A full analysis of your account with a prioritised action plan, scoped and quoted after the free review.</p><ul><li>Existing email flows</li><li>Subscriber collection methods</li><li>Customer segmentation</li><li>Campaign performance</li><li>Missed retention opportunities</li><li>Potential deliverability problems</li></ul><a class="btn" href="mailto:${SITE.email}?subject=Full%20email%20audit%20enquiry">Ask about a full audit</a></div>`,
  retention: () => ['Monthly email strategy', 'Campaign calendar planning', 'Copywriting and design', 'Automation optimisation', 'A/B testing', 'Segmentation', 'Performance reporting'].map((x) => `<li>${x}</li>`).join(''),
  talkbtns: talkBtns,
  'process-brands': () => [['Discovery and brief', 'We align on goals, audience, brand and platform.'], ['Design and creative direction', 'I design the emails to your brand and your offer.'], ['Review and refinement', 'You give feedback, I refine until it is right.'], ['Final delivery', 'Built and tested in your platform, ready to send.']].map(pstep).join(''),
  'process-agencies': () => [['Send the brief', 'Brand guidelines, copy or copy direction, access and the deadline, through your usual channel.'], ['Plan before design', 'I map the flow, segments and goal first, so every email has a job to do.'], ['Design in Figma', 'I design to the client brand and share it for your review.'], ['Build and test', 'Built in your platform from the approved design, then tested across clients and devices.'], ['Handoff', 'Delivered ready to schedule, with a short note on what was done.']].map(pstep).join(''),
  tools: () => chips(['Slack', 'ClickUp', 'Asana', 'Figma', 'Klaviyo']),
  hire: hireHtml,
  'faq-brands': () => faqHtml(FAQ.brands),
  'faq-agencies': () => faqHtml(FAQ.agencies),
  autos: () => AUTOS.map((x) => `<a class="ac" href="automation-${x.slug}.html" data-cursor="Read"><div class="af0"><span class="num">${x.n}</span><em class="${x.status === 'Delivered' ? 'ok' : 'wip'}">${x.status}</em></div><div class="at">${x.tags.map((t) => `<span>${t}</span>`).join('')}</div><h3>${x.short}</h3><div class="mf" aria-label="How the workflow runs">${x.flow.map((s) => `<b>${s}</b>`).join('<i>&rarr;</i>')}</div><p>${x.problem}</p><span class="more">Read the case study <i>&#8599;</i></span></a>`).join(''),
  proof: () => [['71%', 'of one launch\'s revenue came from email'], ['800 to 3,000', 'subscribers grown in two weeks, before a launch'], ['6+ years', 'of email marketing experience']].map((s) => `<div class="stat"><div class="n">${s[0]}</div><div class="l">${s[1]}</div></div>`).join(''),
  fix: () => [
    ['Visitors leave without buying', 'Browse and cart abandonment automation'],
    ['Customers purchase only once', 'Post-purchase and replenishment flows'],
    ['Subscribers are not converting', 'Welcome series and segmentation'],
    ['Revenue depends heavily on paid ads', 'Retention and email campaign strategy'],
    ['Emails are not reaching inboxes', 'Deliverability audit'],
    ['Customers become inactive', 'Win-back campaigns']
  ].map((s) => `<div class="fr"><div class="pb"><span>The problem</span>${s[0]}</div><div class="ar2">&rarr;</div><div class="sl"><span>What I build</span>${s[1]}</div></div>`).join(''),
  stats: () => [['150', 'Upwork jobs completed', 150], ['100%', 'Job Success Score on Upwork', 100], ['7', 'Certifications: 4 from Klaviyo, 3 from HubSpot', 7], ['2024', 'Email template designer at Ecom Luxx, a Shopify agency, since August', 0]].map((s) => `<div class="stat"><div class="n" ${s[2] ? `data-count="${s[2]}" data-suffix="${s[0].replace(/[0-9,]/g, '')}"` : ''}>${s[0]}</div><div class="l">${s[1]}</div></div>`).join(''),
  getting: () => [
    ['One brief, then I run with it', 'You send the brief once. I take it from design to a tested build without daily check-ins.'],
    ['I chase what is missing', 'I gather assets, links and approvals from your client, so you do not have to.'],
    ['Checked before it reaches you', 'Links, previews, mobile rendering and segmentation are tested before I hand anything over.'],
    ['Updates, not interruptions', 'A short note at each milestone. If something blocks the work, I tell you early.'],
    ['Brand-true, every send', 'Designed from the client site and guidelines, so emails feel like their brand, not a template.'],
    ['Your name stays on top', 'White-label, NDA-friendly, and a non-solicitation clause whenever you want one.']
  ].map((s) => card(s[0], s[1])).join(''),
  deliverables: () => [
    ['Email production', 'Template and campaign design in Figma, built in the client platform, with copy written alongside you when needed.', ['Campaign design and builds', 'Figma email designs', 'Reusable email templates', 'Copy written with you or around yours'], '48 to 72 hours'],
    ['Lifecycle marketing', 'The automated emails that earn while you sleep, planned and wired with the right triggers.', ['Welcome flows', 'Abandoned-cart flows', 'Post-purchase flows', 'Win-back flows'], 'Delivery date agreed at scoping'],
    ['CRM automation', 'Workflows in the platforms your clients already use, such as HubSpot and GoHighLevel.', ['Pipeline setup', 'Workflow setup', 'Lead nurturing sequences', 'Segmentation and tagging'], 'Delivery date agreed at scoping'],
    ['Technical implementation', 'The behind-the-scenes setup that makes the emails land and track properly.', ['Platform migrations', 'Platform and store integrations', 'Forms and tracking', 'Deliverability checks: authentication, list hygiene, sender reputation'], 'Delivery date agreed at scoping'],
    ['Ongoing support', 'A steady hand on the calendar once the first project goes well.', ['Monthly campaigns', 'Performance reporting for clients', 'Flow upkeep and testing'], 'Agreed in a monthly scope']
  ].map((s) => `<div class="cc"><h3>${s[0]}</h3><p>${s[1]}</p><ul>${s[2].map((x) => `<li>${x}</li>`).join('')}</ul><span class="tg">${s[3]}</span></div>`).join(''),
  engage: () => [
    ['Project-based support', 'Individual campaigns, flows or CRM automation projects, scoped with a clear deliverable and a delivery date.'],
    ['Overflow support', 'Flexible extra capacity when your internal team is busy, so client work never waits for a free designer or builder.'],
    ['Monthly partnership', 'Recurring, dedicated email and automation support for your clients, with a steady calendar and reporting.']
  ].map((s, n) => `<div class="card"><span class="tg">Option ${n + 1}</span><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join(''),
  ptr: () => [
    ['Education brand', 'Open rates were stuck at 38% and monthly email revenue at $40K, sent as one message to one list.', 'Behaviour-based segments, valuable educational content, and A/B tests that showed plain text beat designed templates.', 'Open rate up to 61%. Monthly email revenue $91K in 90 days.'],
    ['Emerging bag brand: launch', 'A cold launch to about 800 subscribers, with no earlier launch to learn from.', 'A sequenced email and SMS pre-launch that told a story, plus a countdown landing page.', '71% of launch revenue came from email: $6,783 against $2,717 from other channels.'],
    ['Emerging bag brand: list growth', 'A small list and only a two-week window before launch.', 'Social stories, factory pictures, an email referral program with points toward discounts, and a sign-up landing page.', 'List grew from 800 to 3,000 subscribers in two weeks.']
  ].map((s) => `<div class="pr"><h4>${s[0]}</h4><dl><dt>The problem</dt><dd>${s[1]}</dd><dt>What I did</dt><dd>${s[2]}</dd><dt>The outcome</dt><dd class="o">${s[3]}</dd></dl></div>`).join(''),
  team: () => [
    ['Communication', 'In your usual channel, whether that is Slack, ClickUp or Asana. A short note at each milestone, and an early heads-up if anything blocks the work.'],
    ['Project handover', 'You send the brief once. I gather the assets, links and approvals I need, and hand back a finished build with a short note on what was done.'],
    ['Revisions', 'Revision rounds are agreed when we scope the project, so there are no surprises for you or your client.'],
    ['Confidentiality', 'White-label by default. I sign your NDA before I see client material, I only contact your clients if you ask, and I am glad to sign a non-solicitation clause.'],
    ['Working style', 'I follow each client\'s brand guidelines and your existing processes, and I work independently or alongside your internal team, whichever suits the project.'],
    ['Delivery', 'Links, previews, mobile rendering and segmentation are tested before handover. It arrives built in the client platform, ready to schedule under your name.']
  ].map((s) => card(s[0], s[1])).join(''),
  skills: () => [
    ['Email design', 'On-brand, mobile-first emails designed in Figma from your client brand guidelines.'],
    ['Klaviyo build and QA', 'Templates built, flows wired, links and previews tested before anything goes live.'],
    ['Flow strategy and automation', 'Welcome, abandoned cart, post-purchase and win-back flows with segmentation that makes sense.'],
    ['Campaign production', 'Promos, launches and newsletters on a repeatable schedule, so campaign calendars never slip.'],
    ['Deliverability checks', 'Klaviyo Deliverability Certified: authentication, list hygiene and sender reputation reviewed.'],
    ['Reporting', 'Clear monthly performance reports your account managers can send to clients.']
  ].map((s) => card(s[0], s[1])).join(''),
  footer: () => [['LinkedIn', SITE.linkedin], ['Instagram', SITE.instagram], ['Email: ' + SITE.email, 'mailto:' + SITE.email]].map((l) => `<a href="${l[1]}">${l[0]}</a>`).join('')
};
$$('[data-render]').forEach((el) => { const f = R[el.dataset.render]; if (f) html(el, f()); });

/* ---------- Filter UI ---------- */
function filterRow(label, list, cur, key) {
  return `<div class="frow"><span>${label}</span>${list.map((n) => `<button type="button" class="fb${n === cur ? ' on' : ''}" data-k="${key}" data-v="${n}">${n}</button>`).join('')}</div>`;
}
function openBox(src, alt, wide) {
  const o = document.createElement('div'); o.className = 'lb' + (wide ? ' wide' : ''); o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', alt);
  o.innerHTML = `<button type="button" class="x" aria-label="Close">Close &times;</button><div class="sc"><img src="${src}" alt="${alt}"></div>`;
  const close = () => { o.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', k); };
  const k = (e) => { if (e.key === 'Escape') close(); };
  o.addEventListener('click', (e) => { if (e.target === o || e.target.closest('.x')) close(); });
  document.addEventListener('keydown', k); document.body.style.overflow = 'hidden'; document.body.appendChild(o); o.querySelector('.x').focus();
}
const FEATURED = ['aurum-newsletter', 'odevie-next-size', 'purau-welcome', 'cart-still-thinking', 'nanohex-live', 'vip-welcome'];
function initGallery(root) {
  const lim = +root.dataset.limit || 0;
  const st = { type: 'All', niche: 'All', more: false };
  function draw() {
    const f = lim ? FEATURED.map((n) => EMAILS.find((e) => e.img === n)).filter(Boolean) : EMAILS.filter((e) => (st.type === 'All' || e.type === st.type) && (st.niche === 'All' || e.niche === st.niche));
    const shown = f;
    html(root, (lim ? '' : `<div class="filters">${filterRow('Email type', TYPES, st.type, 'type')}${filterRow('Industry', NICHES, st.niche, 'niche')}</div>`) +
      (f.length ? '' : '<div class="empty">Nothing in that combination yet. Try another industry or email type.</div>') +
      `<div class="gal">${shown.map((e, i) => `<article data-cursor="Scroll" style="--i:${i}" data-full="img/${e.img}-full.webp" data-alt="${e.head}" tabindex="0" role="button" aria-label="Open full email: ${e.head}"><div class="mail shot"><img src="img/${e.img}-full.webp" alt="${e.head}, ${e.type.toLowerCase()} email for ${e.brand}" loading="lazy"><span class="view">Scroll to preview &middot; click to open</span></div><div class="cap"><strong>${e.head}</strong><span>${e.type} &middot; ${e.niche}</span></div></article>`).join('')}</div>` +
            (lim ? `<div class="more-row"><a class="btn coral" href="portfolio.html">See full portfolio, all ${EMAILS.length} designs <span class="ar">&rarr;</span></a></div>` : '') + `<p class="fine">Hover over a design to scroll through it, or click to open it full length. Designed as templates for sample brands, with placeholders where client details go.</p>`);
  }
  const fit = (img) => { const f = img.parentElement; const d = Math.max(0, img.offsetHeight - f.offsetHeight); img.style.setProperty('--dist', d + 'px'); img.style.setProperty('--dur', Math.max(2, d / 140) + 's'); };
  root.addEventListener('load', (e) => { if (e.target.matches && e.target.matches('.shot img')) fit(e.target); }, true);
  window.addEventListener('resize', () => root.querySelectorAll('.shot img').forEach(fit));
  root.addEventListener('click', (e) => {
    const art = e.target.closest('article[data-full]'); if (art) { openBox(art.dataset.full, art.dataset.alt); return; }
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k) { st[b.dataset.k] = b.dataset.v; st.more = false; } else st.more = !st.more;
    draw();
  });
  draw();
}
function initFlows(root) {
  const mode = root.dataset.flows;
  const data = mode === 'type' ? FLOWS_TYPE : FLOWS_PLAT;
  const opts = mode === 'type' ? FLOW_FILTER_TYPE : FLOW_FILTER_PLAT;
  let cur = opts[0];
  function draw() {
    const f = data.filter((x) => cur === 'All' || x.group === cur);
    html(root, `<div class="filters">${filterRow(mode === 'type' ? 'Flow' : 'Platform', opts, cur, 'f')}</div><div class="grid">${f.map((x, i) => `<div class="fcard" style="--i:${i}"><div class="top"><h3>${x.name}</h3><span class="tag">${x.img ? "Real workflow \u00b7 " : mode === "type" ? "Example \u00b7 " : ""}${x.tag}</span></div>${x.img ? `<img class="wf" data-cursor="Open" src="${x.img}" alt="${x.name} workflow in HubSpot, client details blurred" loading="lazy" data-zoom="${x.img}">` : ''}${x.img ? '' : `<div class="trig"><small>Starts when</small>${x.trigger}</div><ol class="tl">${x.steps.map((s, j) => `<li style="--j:${j}"><span class="dy">${s[0]}</span><span class="em"><small>Email ${j + 1}</small>${s[1]}</span></li>`).join('')}</ol>`}<p style="font-size:14px;opacity:.85">${mode === 'platform' ? 'Built in ' + x.tag + '. ' : ''}${x.note}</p></div>`).join('')}</div><p class="fine">Cards marked &ldquo;Real workflow&rdquo; are screenshots of automations I built (click to enlarge). Cards marked &ldquo;Example&rdquo; are simple illustrations of the emails a flow usually sends and when.</p>`);
  }
  root.addEventListener('click', (e) => { const z = e.target.closest('[data-zoom]'); if (z) { openBox(z.dataset.zoom, z.alt, true); return; } const b = e.target.closest('button[data-k]'); if (b) { cur = b.dataset.v; draw(); } });
  draw();
}
$$('[data-gallery]').forEach(initGallery);
$$('[data-flows]').forEach(initFlows);

/* ---------- Hero headline words ---------- */
$$('[data-split]').forEach((h) => {
  h.setAttribute('aria-label', h.textContent);
  const ws = [];
  h.childNodes.forEach((n) => n.textContent.split(' ').filter(Boolean).forEach((w) => ws.push([w, n.nodeType === 1])));
  html(h, ws.map(([w, it], i) => `<span class="w${it ? ' it' : ''}" aria-hidden="true" style="--i:${i}">${w}</span>`).join(' '));
});

/* ---------- Perspective strip of real emails in the hero ---------- */
const STRIP = ['bf-launch', 'purau-welcome', 'odevie-next-size', 'aurum-newsletter', 'vip-welcome', 'cart-still-thinking', 'odevie-size-up'];
$$('[data-strip]').forEach((el) => {
  const pick = STRIP.filter((n) => EMAILS.some((e) => e.img === n));
  const mid = (pick.length - 1) / 2;
  html(el, `<div class="rail">${pick.map((n, i) => { const d = (i - mid) / mid; return `<figure style="--d:${d.toFixed(2)}"><img src="img/${n}.webp" alt="" loading="lazy"></figure>`; }).join('')}</div>
  <div class="chip c1"><b>50+</b><span>platforms I have<br>worked across</span></div><div class="chip c2"><b class="uk">UK</b><span>hours, also available<br>in US hours</span></div>`);
});

/* ---------- Scroll-lit statement ---------- */
$$('[data-scrub]').forEach((p) => {
  const ws = [];
  p.childNodes.forEach((n) => n.textContent.split(' ').filter(Boolean).forEach((w) => ws.push([w, n.nodeType === 1])));
  html(p, ws.map(([w, it]) => `<span class="${it ? 'it' : ''}">${w}</span>`).join(' '));
  const sp = [...p.children];
  const upd = () => {
    const r = p.getBoundingClientRect(), vh = innerHeight;
    const t = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.6 + r.height * 0.4)));
    const n = Math.round(t * sp.length);
    sp.forEach((s, i) => s.classList.toggle('on', i < n));
  };
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { sp.forEach((s) => s.classList.add('on')); return; }
  addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
});

/* ---------- Router and navigation ---------- */
let first = true;
function route() {
  const v = 'brands';
  $$('.view').forEach((m) => m.classList.toggle('on', m.dataset.view === v));
  $$('.switch a').forEach((a) => a.classList.toggle('on', a.dataset.v === v));
  $$('.links[data-for]').forEach((l) => { l.style.display = l.dataset.for === v ? '' : 'none'; });
  if ($('main.view')) document.title = 'Dorcas Oni | Email design and Klaviyo for ecommerce brands';
  if (!first) window.scrollTo({ top: 0, behavior: 'instant' });
  first = false;
  startCounters();
}
window.addEventListener('hashchange', route);
setTimeout(() => { const id = location.hash.slice(1); if (!id || id === 'agencies' || id === 'brands') return; const t = $(`.view.on [data-sec="${id}"]`); if (t) t.scrollIntoView({ block: 'start' }); }, 350);
document.addEventListener('click', (e) => {
  const g = e.target.closest('[data-go]'); if (!g) return;
  e.preventDefault();
  const t = $(`.view.on [data-sec="${g.dataset.go}"]`);
  if (t) {
    t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const fix = () => { const d = t.getBoundingClientRect().top; if (Math.abs(d) > 12) window.scrollBy({ top: d, behavior: 'smooth' }); };
    setTimeout(fix, 1000); setTimeout(fix, 2200);
  }
});
const nav = $('#nav');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 10), { passive: true });

/* ---------- Count-up numbers ---------- */
let io;
function startCounters() {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  io = io || new IntersectionObserver((es) => es.forEach((en) => {
    if (!en.isIntersecting) return;
    io.unobserve(en.target);
    const el = en.target, end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
    (function tick(t) {
      const p = Math.min((t - t0) / 1400, 1), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
      el.textContent = v.toLocaleString('en-US') + (p === 1 ? suf : '');
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }), { threshold: 0.6 });
  $$('.view.on [data-count]').forEach((el) => io.observe(el));
}
route();
