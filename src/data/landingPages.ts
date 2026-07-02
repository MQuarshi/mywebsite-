export interface LandingPage {
  path: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  h1Accent: string;
  intro: string[];
  image: string;
  imageAlt: string;
  serviceName: string;
  sections: { heading: string; text: string }[];
  features: { title: string; desc: string }[];
  faqs: { question: string; answer: string }[];
}

export const landingPages: LandingPage[] = [
  {
    path: '/360-photo-booth-rental-atlanta',
    metaTitle: '360 Photo Booth Rental Atlanta | In The Moment ATL',
    metaDescription:
      'Rent a 360 photo booth in Atlanta for weddings, parties & corporate events. Slow-motion video, LED lighting, instant sharing & an on-site attendant included. Get a quote!',
    eyebrow: '360 Video Booth',
    h1: '360 Photo Booth Rental',
    h1Accent: 'in Atlanta',
    intro: [
      "The 360 photo booth is the most requested photo booth experience in Atlanta right now — and for good reason. Guests step onto a platform while a camera arm sweeps around them, capturing cinematic slow-motion video from every angle. The result is scroll-stopping content your guests will share the moment it hits their phones.",
      "Our Atlanta 360 booth rental includes everything: delivery, setup, breakdown, professional LED lighting, trendy props, custom branded overlays, and a friendly on-site experience director who keeps the line moving and the energy high.",
    ],
    image: '/images/services/360-booth.webp',
    imageAlt: '360 photo booth rental in Atlanta with LED lighting and platform',
    serviceName: '360 Photo Booth Rental',
    sections: [
      {
        heading: 'Perfect for Weddings, Parties & Brand Activations',
        text: "From Buckhead weddings to Midtown corporate galas, sweet 16s in Decatur to brand activations at Atlanta trade shows — the 360 booth fits any event where you want guests talking, laughing, and posting. Add a red carpet and stanchions for a true celebrity entrance moment.",
      },
      {
        heading: 'Viral-Ready Videos, Delivered Instantly',
        text: "Every clip comes with slow-motion effects, music, and your custom overlay or event branding. Guests receive their videos instantly by text or QR code, and you get full online gallery access after the event — perfect for reliving the night or fueling your social media.",
      },
    ],
    features: [
      { title: 'Holds 4–6 Guests', desc: 'Our XL platform fits the whole crew in one spin.' },
      { title: 'HD-4K Capture', desc: 'Crisp, cinematic slow-motion video every time.' },
      { title: 'Instant Sharing', desc: 'Text, email, and QR code delivery on the spot.' },
      { title: 'Attendant Included', desc: 'A pro runs the booth so you can enjoy the party.' },
    ],
    faqs: [
      {
        question: 'How much does it cost to rent a 360 photo booth in Atlanta?',
        answer:
          'Atlanta 360 photo booth rentals typically range from $300 to $800+ depending on the event duration and add-ons. Contact In The Moment ATL for a custom quote — delivery, setup, and an attendant are always included.',
      },
      {
        question: 'How much space does a 360 photo booth need?',
        answer:
          'We recommend a 10x10 ft area with access to a standard power outlet. This gives guests room to line up, spin, and view their videos comfortably.',
      },
      {
        question: 'How many people fit on the 360 booth at once?',
        answer:
          'Our XL 360 platform comfortably holds 4 to 6 guests at a time, making it perfect for group moments at weddings, birthdays, and corporate events.',
      },
    ],
  },
  {
    path: '/selfie-photo-booth-rental-atlanta',
    metaTitle: 'Selfie Photo Booth Rental Atlanta | In The Moment ATL',
    metaDescription:
      'Modern selfie photo booth rental in Atlanta. Sleek open-air design, instant digital sharing, custom overlays & props. Perfect for weddings, parties & corporate events.',
    eyebrow: 'Selfie Booth',
    h1: 'Selfie Photo Booth Rental',
    h1Accent: 'in Atlanta',
    intro: [
      "Classic photo booth fun with a sleek, modern twist. Our Atlanta selfie booth is an open-air setup with a high-resolution iPad capture system, flattering LED lighting, and instant digital delivery — no bulky enclosed box, just beautiful photos and GIFs your guests will actually keep.",
      "Every selfie booth rental includes delivery, setup, and breakdown anywhere in metro Atlanta, plus custom overlays that match your event theme, trendy props, and a live online gallery so nobody misses a moment.",
    ],
    image: '/images/services/selfie-booth.webp',
    imageAlt: 'Open-air selfie photo booth rental in Atlanta with ring light',
    serviceName: 'Selfie Photo Booth Rental',
    sections: [
      {
        heading: 'An Open-Air Booth That Fits Any Venue',
        text: "The compact, open-air design works in ballrooms, backyards, offices, and everything in between. Use your venue as the backdrop — no green screen needed — or add a custom backdrop for a fully branded photo moment. It's the easiest way to level up birthdays, baby showers, graduations, church events, and holiday parties.",
      },
      {
        heading: 'Photos, GIFs & Boomerangs — Shared Instantly',
        text: "Guests snap a photo, GIF, or boomerang and send it straight to their phone by text, email, or QR code. Digital sharing keeps the fun going after the event and puts your celebration (or your brand) on everyone's feed.",
      },
    ],
    features: [
      { title: 'Hi-Res iPad Capture', desc: 'Crystal-clear photos with flattering lighting.' },
      { title: 'Custom Overlays', desc: 'Branded frames that match your event theme.' },
      { title: 'Photos, GIFs & More', desc: 'Multiple capture modes to keep guests engaged.' },
      { title: 'Online Gallery', desc: 'Every capture saved and shareable after the event.' },
    ],
    faqs: [
      {
        question: 'What is a selfie photo booth?',
        answer:
          'A selfie booth is a modern, open-air photo booth with an iPad-based capture system and LED lighting. Guests take photos, GIFs, and boomerangs that are delivered instantly to their phones — no attendant-operated camera or enclosed booth required.',
      },
      {
        question: 'Does the selfie booth rental include props and a backdrop?',
        answer:
          'Yes — trendy props are included with every rental, and you can use your venue as the backdrop or add a custom backdrop as an upgrade.',
      },
      {
        question: 'Can guests share their photos right away?',
        answer:
          'Absolutely. Photos and GIFs are delivered instantly by text, email, or QR code, and everything is collected in an online gallery you can access after the event.',
      },
    ],
  },
  {
    path: '/dslr-photo-booth-rental-atlanta',
    metaTitle: 'DSLR Photo Booth Rental Atlanta | In The Moment ATL',
    metaDescription:
      'Premium DSLR photo booth rental in Atlanta with professional lighting, custom backdrops & studio-quality photos. Ideal for weddings, galas & corporate events.',
    eyebrow: 'Deluxe DSLR Booth',
    h1: 'DSLR Photo Booth Rental',
    h1Accent: 'in Atlanta',
    intro: [
      "When photo quality matters most, our deluxe DSLR photo booth delivers studio-grade results. Professional camera, professional lighting, and crisp, print-worthy images that look like they came from a photographer — because the technology is the same.",
      "This is our premium booth experience: enhanced props, custom backdrops, professional lighting, and an on-site experience director, all included with delivery and setup anywhere in the Atlanta metro area.",
    ],
    image: '/images/services/deluxe selfie booth.webp',
    imageAlt: 'Deluxe DSLR photo booth rental in Atlanta with professional lighting',
    serviceName: 'DSLR Photo Booth Rental',
    sections: [
      {
        heading: 'Studio-Quality Photos at Your Event',
        text: "The DSLR booth is the choice for Atlanta weddings, galas, and upscale corporate events where the photos become keepsakes. Flattering professional lighting and a high-end camera mean every guest looks their best — no grainy, dim phone-quality shots.",
      },
      {
        heading: 'Fully Customized to Your Event',
        text: "Choose your backdrop, customize your photo template with names, dates, or logos, and pick props that match your theme. Add a red carpet and stanchions for a glamorous entrance your guests will never forget.",
      },
    ],
    features: [
      { title: 'Professional DSLR Camera', desc: 'Sharp, print-quality photos every time.' },
      { title: 'Pro Lighting', desc: 'Studio lighting that flatters every guest.' },
      { title: 'Custom Backdrops', desc: 'Premium backdrops matched to your event style.' },
      { title: 'Enhanced Props', desc: 'Upgraded prop selection for the deluxe experience.' },
    ],
    faqs: [
      {
        question: 'What is the difference between a DSLR booth and a selfie booth?',
        answer:
          'A DSLR booth uses a professional camera and studio lighting for print-quality photos, while a selfie booth uses a high-resolution iPad system. The DSLR booth is ideal for weddings and galas; the selfie booth is a sleek, budget-friendly option for any celebration.',
      },
      {
        question: 'Can we get prints at the event?',
        answer:
          'Ask us about print options when you book — we offer digital delivery standard with every rental, and print packages are available for events where guests want a physical keepsake.',
      },
      {
        question: 'Is the DSLR photo booth good for corporate events?',
        answer:
          'Yes — with custom logo branding on every photo and a polished, professional setup, the DSLR booth is a favorite for Atlanta corporate events, galas, and brand activations.',
      },
    ],
  },
  {
    path: '/wedding-photo-booth-atlanta',
    metaTitle: 'Wedding Photo Booth Rental Atlanta | In The Moment ATL',
    metaDescription:
      'Elegant wedding photo booth rentals in Atlanta. 360 video booths & photo booths with custom overlays, props & instant sharing. Make your reception unforgettable!',
    eyebrow: 'Weddings',
    h1: 'Wedding Photo Booth',
    h1Accent: 'Rentals in Atlanta',
    intro: [
      "Your wedding photographer captures the ceremony — a photo booth captures the party. From cocktail hour selfies to slow-motion 360 videos on the dance floor, our wedding photo booth rentals give your guests an experience they'll rave about and give you a gallery of candid memories you'll treasure.",
      "We serve weddings across metro Atlanta — Buckhead ballrooms, Marietta barns, Decatur gardens, and everywhere in between — with elegant setups that complement your décor, not clash with it.",
    ],
    image: '/images/gallery/wedding-3.webp',
    imageAlt: 'Bride and groom posing with a luxury photo booth at an Atlanta wedding reception',
    serviceName: 'Wedding Photo Booth Rental',
    sections: [
      {
        heading: 'Designed Around Your Wedding',
        text: "Custom overlays with your names and wedding date, backdrops that match your color palette, and props that fit your vibe — playful, elegant, or both. Choose the 360 video booth for a showstopper moment, the DSLR booth for classic print-worthy portraits, or the selfie booth for easy all-night fun.",
      },
      {
        heading: 'A Guest Book Your Guests Will Actually Love',
        text: "Every photo and video lands in your online gallery after the reception — a candid, unfiltered record of the best night of your life. Many couples tell us the booth gallery is the first thing they look through after the honeymoon.",
      },
    ],
    features: [
      { title: 'Custom Wedding Overlays', desc: 'Your names, date, and style on every photo.' },
      { title: 'Elegant Setups', desc: 'Clean, luxe designs that fit your reception décor.' },
      { title: 'All-Night Fun', desc: 'An attendant keeps the booth running while you dance.' },
      { title: 'Full Gallery Access', desc: 'Every candid moment, yours to keep forever.' },
    ],
    faqs: [
      {
        question: 'How much does a wedding photo booth cost in Atlanta?',
        answer:
          'Atlanta wedding photo booth packages typically range from $300 to $800+ depending on booth type, hours, and add-ons like custom backdrops or a red carpet entrance. Contact In The Moment ATL for a personalized quote.',
      },
      {
        question: 'When should I book a photo booth for my wedding?',
        answer:
          'We recommend booking 2–6 months in advance, especially for spring and fall Saturday weddings in Atlanta, which fill up fastest.',
      },
      {
        question: 'Do you coordinate with our venue and planner?',
        answer:
          'Yes — we handle delivery, setup, and breakdown, arrive 60–90 minutes early, and coordinate timing directly with your venue or planner so everything is seamless.',
      },
    ],
  },
  {
    path: '/corporate-photo-booth-atlanta',
    metaTitle: 'Corporate Event Photo Booth Atlanta | In The Moment ATL',
    metaDescription:
      'Corporate photo booth rentals in Atlanta with custom logo branding, data capture & instant sharing. Perfect for holiday parties, galas, trade shows & brand activations.',
    eyebrow: 'Corporate & Brand Events',
    h1: 'Corporate Photo Booth',
    h1Accent: 'Rentals in Atlanta',
    intro: [
      "Give your team, clients, or customers an experience worth posting. Our corporate photo booth rentals bring polished, fully branded photo and 360 video experiences to Atlanta holiday parties, galas, product launches, trade shows, and brand activations.",
      "Every photo, GIF, and video carries your logo and campaign branding — turning every guest share into organic reach for your company. Setup is professional, on time, and completely handled by our team.",
    ],
    image: '/images/gallery/corporate-1.webp',
    imageAlt: 'Branded corporate photo booth at an Atlanta company event',
    serviceName: 'Corporate Event Photo Booth Rental',
    sections: [
      {
        heading: 'Your Brand on Every Share',
        text: "Custom logo overlays, branded backdrops, and even branded booth wraps put your company front and center in every photo and video. For trade shows and activations, the booth becomes a crowd magnet that draws attendees to your space and sends them away with branded content.",
      },
      {
        heading: 'Professional, Insured & Easy to Book',
        text: "We work with corporate planners, marketing teams, and venues across metro Atlanta. Expect clear communication, early arrival, a professional on-site attendant, and a post-event gallery of every capture — perfect for your internal recaps and social channels.",
      },
    ],
    features: [
      { title: 'Custom Logo Branding', desc: 'Your logo on every photo, GIF, and video.' },
      { title: 'Trade Show Ready', desc: 'A crowd-drawing experience for your booth space.' },
      { title: 'Fast, Pro Setup', desc: 'On time, self-sufficient, and venue-friendly.' },
      { title: 'Post-Event Gallery', desc: 'All branded content delivered after the event.' },
    ],
    faqs: [
      {
        question: 'Can the photo booth be branded with our company logo?',
        answer:
          'Yes — custom logo branding is included with every corporate rental. Your logo appears on photo overlays, and we offer branded backdrops and booth customization for a fully on-brand experience.',
      },
      {
        question: 'Do you do multi-day trade show rentals?',
        answer:
          'Yes, we offer multi-day packages for trade shows, conferences, and brand activations in Atlanta. Contact us with your event dates for a custom quote.',
      },
      {
        question: 'Is the booth good for employee holiday parties?',
        answer:
          'It is one of our most popular corporate bookings — the 360 booth and selfie booth are both holiday party favorites that get every department mingling and laughing together.',
      },
    ],
  },
  {
    path: '/birthday-photo-booth-atlanta',
    metaTitle: 'Birthday Party Photo Booth Rental Atlanta | In The Moment ATL',
    metaDescription:
      'Birthday photo booth rentals in Atlanta for milestone birthdays, sweet 16s & kids’ parties. Custom themed overlays, props & instant sharing. Book your date today!',
    eyebrow: 'Birthdays & Sweet 16s',
    h1: 'Birthday Photo Booth',
    h1Accent: 'Rentals in Atlanta',
    intro: [
      "Whether it's a first birthday, a sweet 16, or a golden 50th, a photo booth turns a birthday party into an event. Guests entertain themselves, the guest of honor gets a gallery full of candid memories, and everyone leaves with photos they'll actually keep.",
      "We match the booth to your theme — custom overlays with the birthday name and age, backdrops in your party colors, and props that fit everything from princess parties to all-black affairs. Delivery, setup, and an attendant are always included.",
    ],
    image: '/images/gallery/birthday-1.webp',
    imageAlt: 'Family celebrating a 50th birthday with a gold themed photo booth in Atlanta',
    serviceName: 'Birthday Party Photo Booth Rental',
    sections: [
      {
        heading: 'Every Milestone Deserves a Photo Moment',
        text: "Sweet 16s and quinceañeras love the 360 booth's viral videos. Milestone birthdays — 30th, 40th, 50th and beyond — shine with elegant themed overlays and glam setups. Kids' parties get fun props and instant prints of pure joy. Whatever the age, we've built a booth experience around it.",
      },
      {
        heading: 'Easy for the Host, Unforgettable for Guests',
        text: "You're already planning food, décor, and a guest list — the booth is the one thing you won't have to think about. We arrive early, set up quietly, run the booth all party long, and send you the full gallery afterward. Add a balloon garland or marquee numbers to complete the look.",
      },
    ],
    features: [
      { title: 'Custom Themed Overlays', desc: 'Name, age, and party theme on every photo.' },
      { title: 'All Ages Welcome', desc: 'From kids’ parties to 50th birthday galas.' },
      { title: 'Party-Ready Props', desc: 'Props matched to your theme and colors.' },
      { title: 'Instant Sharing', desc: 'Photos and videos texted on the spot.' },
    ],
    faqs: [
      {
        question: 'How much does a birthday party photo booth cost in Atlanta?',
        answer:
          'Birthday photo booth rentals in Atlanta typically start around $300 and vary by booth type, hours, and add-ons like balloon garlands or marquee numbers. Contact In The Moment ATL for a custom quote.',
      },
      {
        question: 'Can the photo booth match my party theme?',
        answer:
          'Yes — custom overlays with the guest of honor’s name, age, and colors are included, and we can coordinate backdrops and props to match any theme.',
      },
      {
        question: 'Is the 360 booth good for a sweet 16?',
        answer:
          'The 360 booth is our most requested rental for sweet 16s — teens love the slow-motion videos, and everything is shareable to social media instantly.',
      },
    ],
  },
  {
    path: '/graduation-photo-booth-atlanta',
    metaTitle: 'Graduation Photo Booth Rental Atlanta | In The Moment ATL',
    metaDescription:
      'Graduation party photo booth rentals in Atlanta. Custom school-color overlays, caps-and-gowns props & instant sharing for high school & college grads. Book now!',
    eyebrow: 'Graduations & School Events',
    h1: 'Graduation Photo Booth',
    h1Accent: 'Rentals in Atlanta',
    intro: [
      "They earned the diploma — give them the party to match. A graduation photo booth captures the pride, the friends, and the family all in one place, with keepsake photos the whole crowd can take home.",
      "We customize everything to your graduate: school colors, class year, name overlays, and congratulations backdrops. From high school graduations in Marietta to college celebrations near the Atlanta University Center, we've celebrated with grads all over the metro.",
    ],
    image: '/images/gallery/grad-2.webp',
    imageAlt: 'Friends celebrating at an Atlanta graduation party photo booth with congratulations overlay',
    serviceName: 'Graduation Party Photo Booth Rental',
    sections: [
      {
        heading: 'Perfect for Grad Parties, Proms & School Events',
        text: "Beyond graduation parties, our booths are a hit at proms, homecomings, senior nights, and school fundraisers. Schools love the instant digital delivery — every student leaves with their photos, and there's nothing to print or lose.",
      },
      {
        heading: 'A Keepsake for the Whole Family',
        text: "Graduation brings everyone together — grandparents, cousins, teammates, lifelong friends. The booth gets them all in the frame. After the party, you'll have a full online gallery: one more thing to be proud of from a day full of them.",
      },
    ],
    features: [
      { title: 'School Colors & Class Year', desc: 'Overlays customized to your graduate.' },
      { title: 'Grad-Themed Props', desc: 'Caps, diplomas, and congratulations signs.' },
      { title: 'School Event Ready', desc: 'Proms, homecomings, and senior nights too.' },
      { title: 'Full Online Gallery', desc: 'Every photo delivered after the party.' },
    ],
    faqs: [
      {
        question: 'Do you do photo booths for school events like prom and homecoming?',
        answer:
          'Yes — we serve proms, homecomings, senior nights, and school fundraisers across metro Atlanta, with school-appropriate props and instant digital delivery for students.',
      },
      {
        question: 'Can the overlay show our school colors and class year?',
        answer:
          'Absolutely. Custom overlays with school colors, the class year, and your graduate’s name are included with every graduation rental.',
      },
      {
        question: 'When should I book for graduation season?',
        answer:
          'Graduation season in Atlanta (April–June) books up fast. We recommend reserving your date 6–8 weeks ahead, especially for May weekends.',
      },
    ],
  },
  {
    path: '/quinceanera-photo-booth-atlanta',
    metaTitle: 'Quinceañera Photo Booth Rental Atlanta | In The Moment ATL',
    metaDescription:
      'Quinceañera photo booth rentals in Atlanta. 360 video booth, elegant overlays with her name & theme colors, props & instant sharing. Reserva tu fecha hoy!',
    eyebrow: 'Quinceañeras',
    h1: 'Quinceañera Photo Booth',
    h1Accent: 'Rentals in Atlanta',
    intro: [
      "A quinceañera is once in a lifetime — fifteen years in the making. Our photo booths give the birthday girl and her court a glamorous photo moment, and give every guest a keepsake from a night the whole family will remember.",
      "We design the experience around her: overlays with her name and theme colors, elegant backdrops that complement the décor, and the 360 booth for slow-motion videos of the court in full formalwear. Delivery, setup, and a friendly attendant are always included.",
    ],
    image: '/images/gallery/birthday-4.webp',
    imageAlt: 'Teens celebrating on a 360 photo booth platform at an Atlanta party',
    serviceName: 'Quinceañera Photo Booth Rental',
    sections: [
      {
        heading: 'Glamour for Her, Fun for Everyone',
        text: "The 360 booth is the showstopper — imagine the birthday girl in her dress, captured in cinematic slow motion with her damas and chambelanes around her. The selfie booth keeps the rest of the party entertained all night, from the little cousins to the abuelos.",
      },
      {
        heading: 'Serving Quinceañeras Across Metro Atlanta',
        text: "From ballrooms in Duluth and Lawrenceville to event halls in Marietta, Smyrna, and Jonesboro, we've brought the photo booth experience to quinceañeras all over the Atlanta area. Pair the booth with our throne chair for the ultimate birthday-girl photo moment.",
      },
    ],
    features: [
      { title: 'Her Name, Her Theme', desc: 'Elegant overlays in her exact colors.' },
      { title: '360 Booth Showstopper', desc: 'Slow-motion videos of the court in formalwear.' },
      { title: 'Throne Chair Add-On', desc: 'A royal photo moment for the birthday girl.' },
      { title: 'Fun for All Ages', desc: 'Props and modes the whole family enjoys.' },
    ],
    faqs: [
      {
        question: 'Can the photo booth match my quinceañera theme and colors?',
        answer:
          'Yes — custom overlays with her name and exact theme colors are included, and we can coordinate backdrops and props to match your décor, from butterflies to Paris to charro themes.',
      },
      {
        question: 'Is the 360 booth or selfie booth better for a quinceañera?',
        answer:
          'Many families book both: the 360 booth for the glamorous slow-motion videos of the birthday girl and her court, and the selfie booth to keep guests of all ages entertained through the night.',
      },
      {
        question: 'Do you offer quinceañera packages with throne chairs or balloon garlands?',
        answer:
          'Yes — bundle the photo booth with our throne chair, balloon garlands, or marquee letters for a discount. Ask for a package quote when you book.',
      },
    ],
  },
  {
    path: '/holiday-party-photo-booth-atlanta',
    metaTitle: 'Holiday Party Photo Booth Rental Atlanta | In The Moment ATL',
    metaDescription:
      'Holiday party photo booth rentals in Atlanta for company parties, Christmas celebrations & NYE. Festive overlays, props & instant sharing. Dates fill fast — book early!',
    eyebrow: 'Holiday Parties',
    h1: 'Holiday Party Photo Booth',
    h1Accent: 'Rentals in Atlanta',
    intro: [
      "Holiday parties are the one night the whole crew celebrates together — capture it. From company Christmas parties to Friendsgiving, NYE countdowns to Juneteenth celebrations, a photo booth turns a good party into the one everybody talks about all year.",
      "Festive overlays, seasonal props, and backdrops that match the occasion are all included, along with delivery, setup, and an on-site attendant. For corporate holiday parties, we add your company logo to every photo and video.",
    ],
    image: '/images/banner.webp',
    imageAlt: 'Guests posing with props at an Atlanta holiday party photo booth',
    serviceName: 'Holiday Party Photo Booth Rental',
    sections: [
      {
        heading: 'Company Parties, Family Gatherings & NYE',
        text: "December dates are our busiest of the year — office parties in Midtown, family celebrations in Decatur, New Year's Eve events across the metro. The 360 booth's slow-motion confetti moments and the selfie booth's instant holiday cards are both crowd favorites.",
      },
      {
        heading: 'Book Early — December Fills Fast',
        text: "Holiday weekends in Atlanta book out 2–3 months in advance. If you're planning a company party or a big family gathering, lock in your date by early fall to get your first choice of booth and time slot.",
      },
    ],
    features: [
      { title: 'Festive Overlays & Props', desc: 'Christmas, NYE, and seasonal themes included.' },
      { title: 'Company Logo Branding', desc: 'Your brand on every corporate party photo.' },
      { title: 'Indoor-Venue Friendly', desc: 'Compact setups for offices and event halls.' },
      { title: 'Instant Holiday Cards', desc: 'Guests text photos home before the night ends.' },
    ],
    faqs: [
      {
        question: 'How early should I book a holiday party photo booth in Atlanta?',
        answer:
          'December dates book out 2–3 months ahead. Reserve by September or October for the best choice of dates, especially for Friday and Saturday company parties.',
      },
      {
        question: 'Do you have holiday-themed props and backdrops?',
        answer:
          'Yes — festive props and seasonal overlay designs are included, from Christmas and Hanukkah themes to New Year’s Eve glam, and we can match your party’s specific theme.',
      },
      {
        question: 'Can you do a New Year’s Eve party?',
        answer:
          'Absolutely — NYE is one of our favorite nights of the year. Book early, as we take a limited number of New Year’s Eve events.',
      },
    ],
  },
];
