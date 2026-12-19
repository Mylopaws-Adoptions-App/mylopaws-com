/** Problem-led hub pages: one pet problem, every Mylopaws solution that helps. */
export type SolutionLink = { label: string; href: string; note: string };
export type Problem = {
  slug: string;
  title: string;
  short: string;
  answer: string;
  steps: string[];
  links: SolutionLink[];
  faq: { q: string; a: string }[];
};

export const PROBLEMS: Problem[] = [
  {
    slug: 'dog-has-ticks',
    title: 'My dog has ticks',
    short: 'Remove them safely, stop them coming back, and know when it is tick fever.',
    answer: 'Remove visible ticks with a tick-removal tool, check your dog daily, and start a tick preventive suited to your dog’s age and weight. If your dog has a fever, is dull or has pale gums, see a vet the same day: tick fever can be fatal. For a heavy infestation, a full tick and flea therapy clears the coat and skin in one session.',
    steps: [
      'Twist ticks out gently with a tick-removal tool; never burn or squeeze them.',
      'Check ears, between toes, under the collar and the belly every day.',
      'Start a tick preventive suited to your dog’s age and weight (tablet, spot-on or collar).',
      'Treat your home and bedding too, or ticks come back.',
      'See a vet the same day for fever, dullness, pale gums or dark urine.',
    ],
    links: [
      { label: 'Complete Tick & Flea Elimination Therapy', href: '/therapy-tick-flea-elimination/', note: 'Mylopaws Dermacare, HSR Layout salon or at home' },
      { label: 'Tick and flea products', href: '/shopping/collections/ticks-fleas/', note: 'Mylopaws Shopping, delivered across Bangalore' },
      { label: 'Tick season in Bangalore', href: '/tick-season-bangalore-protect-your-dog/', note: 'Pawprints guide' },
      { label: 'Tick fever in dogs', href: '/tick-fever-dogs-bangalore-monsoon-guide/', note: 'Pawprints guide' },
      { label: 'Bravecto vs Simparica Trio vs Apoquel', href: '/bravecto-vs-simparica-trio-vs-apoquel/', note: 'Pawprints guide' },
    ],
    faq: [
      { q: 'Are ticks a year-round problem in Bangalore?', a: 'Yes. Ticks are active all year in Bangalore, with peaks in warm, humid months, so prevention should be year-round.' },
      { q: 'Can a groomer remove all the ticks?', a: 'A tick and flea therapy removes ticks on the coat and treats the skin, but you also need a preventive and a clean home to stop re-infestation.' },
    ],
  },
  {
    slug: 'dog-keeps-scratching',
    title: 'My dog keeps scratching',
    short: 'Find the cause first: ticks, fleas, infection, allergy or dry skin.',
    answer: 'Constant scratching usually comes from ticks or fleas, a skin infection, an allergy or dry skin. Check the coat for parasites and the skin for redness, smell or flakes. Treat parasites first; for red, smelly or broken skin, see a vet, then a skin therapy can support the treatment.',
    steps: [
      'Part the fur and look for ticks, fleas or flea dirt (black specks).',
      'Check the skin for redness, bumps, a smell, flakes or bald patches.',
      'Rule out parasites first, then consider food or environmental allergy.',
      'See a vet for broken skin, a strong smell, hair loss or scratching that keeps your dog up at night.',
    ],
    links: [
      { label: 'Sensitive Skin Relief Therapy', href: '/therapy-sensitive-skin-relief/', note: 'Mylopaws Dermacare' },
      { label: 'Skin Infection Recovery Therapy', href: '/therapy-skin-infection-recovery/', note: 'Mylopaws Dermacare' },
      { label: 'Online vet consult for skin problems', href: '/dermacare/#vet', note: 'Video or audio, every day 9:30 am to 8:30 pm' },
      { label: 'Why does my dog keep scratching?', href: '/dog-scratching-ticks-fleas-skin-infections-bangalore-2/', note: 'Pawprints guide' },
      { label: 'How to read your dog’s skin', href: '/how-to-read-dog-skin-guide-bangalore/', note: 'Pawprints guide' },
      { label: 'Skin and fur products', href: '/shopping/collections/skin-fur/', note: 'Mylopaws Shopping' },
    ],
    faq: [
      { q: 'Should I bathe my dog more if it is itching?', a: 'Not necessarily. Too many baths with the wrong shampoo dry the skin and make itching worse. Find the cause first, then use a shampoo suited to it.' },
    ],
  },
  {
    slug: 'dog-hair-fall',
    title: 'My dog is shedding too much',
    short: 'Tell normal shedding from a skin problem, and get the undercoat out.',
    answer: 'Most heavy shedding is dead undercoat that has not been brushed out, especially in double-coated breeds. Brush with an undercoat rake several times a week and feed a complete diet. Bald patches, red or smelly skin, or sudden hair loss need a vet check.',
    steps: [
      'Use an undercoat rake or de-shedding tool, not only a slicker brush.',
      'Brush a few times a week, daily in heavy phases.',
      'Feed a complete diet; ask your vet about omega-3.',
      'Never shave a double-coated dog to stop shedding.',
      'See a vet for bald patches, red skin or sudden hair loss.',
    ],
    links: [
      { label: 'Hair Fall Control & De-Shed Therapy', href: '/therapy-de-shedding/', note: 'Mylopaws Dermacare' },
      { label: 'Dog hair fall in Bangalore', href: '/dog-hair-fall-bangalore-causes-solutions/', note: 'Pawprints guide' },
      { label: 'Supplements guide', href: '/dog-cat-supplements-guide-india/', note: 'Pawprints guide' },
      { label: 'Skin and fur products', href: '/shopping/collections/skin-fur/', note: 'Mylopaws Shopping' },
    ],
    faq: [
      { q: 'Do dogs in Bangalore shed all year?', a: 'Many do. Bangalore’s mild climate means many dogs shed steadily through the year instead of in two clear seasons.' },
    ],
  },
  {
    slug: 'leaving-cat-while-travelling',
    title: 'I’m travelling and need someone for my cat',
    short: 'Home boarding with a trusted boarder, and a ride there if you can’t drop them.',
    answer: 'Most cats do best in a calm home rather than a cattery. Mylopaws Homes connects you with curated cat boarders who look after cats in their own homes, and Mylopaws Travel can take your cat there alone if you can’t do the drop yourself. Book early for holidays.',
    steps: [
      'Book 1 to 2 weeks ahead, more for festivals and long weekends.',
      'Check vaccinations are up to date; boarders ask for them.',
      'Pack your cat’s food, litter habits, medicines and a familiar blanket.',
      'Share your vet’s number and an emergency contact with the boarder.',
    ],
    links: [
      { label: 'Mylopaws Homes: curated cat boarders', href: '/homes/', note: 'Cats stay in a real home, not a cattery' },
      { label: 'Mylopaws Travel: solo pet rides', href: '/travel/', note: 'We take your cat to the boarder if you can’t go along' },
      { label: 'Bangalore pet sitters directory', href: '/bangalore-pet-sitters-directory/', note: 'If you prefer a sitter at home' },
    ],
    faq: [
      { q: 'Can Mylopaws take my cat to boarding without me?', a: 'Yes. Mylopaws Travel does solo pet rides and hands your cat over to the boarder. App rides such as Uber Pet and Rapido pet autos need you to ride along.' },
    ],
  },
  {
    slug: 'travelling-with-pet-outstation',
    title: 'I want to travel out of town with my pet',
    short: 'A pet cab that plans breaks, and stays that welcome pets.',
    answer: 'For a road trip from Bangalore, book a pet-friendly stay first, then a pet cab that expects pets and plans breaks every two to three hours. Mylopaws Travel charges ₹50 per km one way, so Coorg is about ₹12,500–₹13,500.',
    steps: [
      'Confirm the stay is pet-friendly and ask for its pet rules.',
      'Carry the vaccination card, food, water, a leash, poop bags and a towel.',
      'Feed a light meal 3 to 4 hours before you leave.',
      'Stop every 2 to 3 hours; never leave your pet alone in a parked car.',
    ],
    links: [
      { label: 'Outstation pet cabs', href: '/travel-outstation/', note: 'Mylopaws Travel' },
      { label: 'Pet taxi cost in Bangalore (2026)', href: '/pet-taxi-cost-bangalore/', note: 'Fares compared' },
      { label: 'Pet-friendly resorts near Bangalore', href: '/pet-friendly-resorts-near-bangalore/', note: '65+ stays' },
      { label: 'Pet cab to Coorg', href: '/pet-cab-bangalore-to-coorg/', note: 'Route and fare' },
      { label: 'Outstation travel checklist', href: '/outstation-travel-pet-bangalore-checklist/', note: 'Pawprints guide' },
    ],
    faq: [
      { q: 'Do I need a certificate to take my dog on a road trip in India?', a: 'Not usually for road travel, but carry the vaccination card: resorts, homestays and some checkposts may ask for it.' },
    ],
  },
  {
    slug: 'flying-with-pet-from-bangalore',
    title: 'I’m flying with my pet from Bangalore',
    short: 'Airline rules, documents and a calm ride to BLR.',
    answer: 'Check your airline’s pet rules first: weight limits, carrier size and fees differ. Get a fit-to-fly certificate and vaccination record, and plan a pet cab to Kempegowda International Airport timed to the airline’s check-in window.',
    steps: [
      'Check the airline’s cabin and cargo rules and book your pet’s space early.',
      'Get the vet certificate and vaccination record the airline asks for.',
      'Crate-train your pet for a week or two before the flight.',
      'Book a pet cab timed to the check-in window, with room for the crate.',
    ],
    links: [
      { label: 'Pet airport transfers', href: '/travel-airport/', note: 'Mylopaws Travel to and from BLR' },
      { label: 'Flying with your pet from Bangalore', href: '/flying-with-pets-from-bangalore-airline-rules/', note: 'Air India, Akasa and IndiGo rules' },
      { label: 'Pet transport to Bangalore airport', href: '/pet-transport-bangalore-airport-guide/', note: 'Pawprints guide' },
    ],
    faq: [
      { q: 'How much is a pet cab to Bangalore airport?', a: 'At ₹50 per km one way, a 40 km trip to Kempegowda International Airport costs about ₹2,000.' },
    ],
  },
  {
    slug: 'bringing-home-new-puppy',
    title: 'I’m bringing home a new puppy',
    short: 'What to buy, the first vet visit, vaccines, and a safe ride home.',
    answer: 'Buy the essentials before day one, see a vet within 2 to 3 days, and keep your puppy off streets and parks until vaccinations are complete, because parvovirus is the biggest threat to puppies in India. A Mylopaws Adoption Kit has the starter items and our 30-day guide in one box.',
    steps: [
      'Buy food, bowls, a collar with ID, a harness, a bed, pads, cleaner and safe toys.',
      'See a vet within 2 to 3 days of bringing your puppy home.',
      'Follow the vaccination and deworming schedule your vet sets.',
      'Potty train at home; no walks outside until vaccinations are done.',
    ],
    links: [
      { label: 'New puppy checklist', href: '/new-puppy-checklist-india-essentials/', note: 'Vet-reviewed Pawprints guide' },
      { label: 'Mylopaws Adoption Kits', href: '/shopping/adoption-kit/', note: 'Starter items plus the Pawprints of Love e-book' },
      { label: 'Puppy vaccination schedule', href: '/puppy-vaccination-schedule-india-bangalore/', note: 'Pawprints guide' },
      { label: 'Stress-Free Puppy Grooming Therapy', href: '/therapy-puppy-grooming/', note: 'Mylopaws Dermacare' },
      { label: 'Pet cab to bring your puppy home', href: '/travel-intracity/', note: 'Mylopaws Travel' },
    ],
    faq: [
      { q: 'When can my puppy go outside?', a: 'Only when your vet confirms the vaccination course is complete. Until then, keep your puppy off streets, parks and away from unknown dogs.' },
    ],
  },
  {
    slug: 'refill-pet-medicines',
    title: 'I need to refill my pet’s medicines',
    short: 'A licensed pet pharmacy that delivers across Bangalore.',
    answer: 'Mylopaws Shopping is a licensed pet pharmacy (Karnataka retail drug licences KA-B62-271350 and KA-B62-271351). Order regular medicines, supplements and tick preventives online; prescription medicines are dispensed against your vet’s prescription.',
    steps: [
      'Note the exact product name, strength and pack size from your vet’s prescription.',
      'Search the shop or send the prescription on WhatsApp.',
      'Order before you run out; set a reminder for monthly medicines.',
    ],
    links: [
      { label: 'Mylopaws Shopping', href: '/shopping/', note: 'Pet food, supplies and medicines' },
      { label: 'Supplements guide', href: '/dog-cat-supplements-guide-india/', note: 'Pawprints guide' },
      { label: 'Bravecto vs Simparica Trio vs Apoquel', href: '/bravecto-vs-simparica-trio-vs-apoquel/', note: 'Pawprints guide' },
    ],
    faq: [
      { q: 'Can I buy prescription pet medicines without a prescription?', a: 'No. Prescription medicines are dispensed only against a vet’s prescription.' },
    ],
  },
];

export const problemBySlug = (slug: string) => PROBLEMS.find((p) => p.slug === slug);
