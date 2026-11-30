// All site copy lives here so components stay presentational.
// Content sourced from khanaanywhere.com.

export const contact = {
  phones: ["9607992777", "9607993777"],
  email: "Khanaanywhere2020@gmail.com",
  address: "Shop no 8, 9 Bilvakunj Apartment, Nageshwarwadi, Aurangabad, Maharashtra, India",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Shop+no+8,+9+Bilvakunj+Apartment,+Nageshwarwadi,+Aurangabad,+Maharashtra,+India",
  whatsapp: "https://wa.me/919607992777",
  playStore: "https://play.google.com/store/apps/details?id=com.khanaanywhere.khananew&hl=en_IN&gl=US",
  socials: [
    { name: "Instagram", url: "https://www.instagram.com/khanaanywhere/?hl=en" },
    { name: "Facebook", url: "https://www.facebook.com/khanaanywhere" },
    { name: "LinkedIn", url: "https://www.linkedin.com/company/khana-anywhere/?originalSubdomain=in" },
    { name: "YouTube", url: "https://www.youtube.com/@khanaanywhere4023" },
  ],
};

export const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "How it works", href: "#how" },
  { label: "Packages", href: "#packages" },
  { label: "Partners", href: "#partners" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export type Meal = { day: string; slot: "Lunch" | "Dinner"; items: string[]; note: string };
export const weeklyMenu: Meal[] = [
  { day: "Monday", slot: "Lunch", items: ["2 Rotis + Rice", "Seasonal Sabji", "Dal Tadka"], note: "Classic weekday thali" },
  { day: "Tuesday", slot: "Dinner", items: ["2 Rotis", "Paneer Curry", "Jeera Rice"], note: "Protein-rich evening meal" },
  { day: "Wednesday", slot: "Lunch", items: ["Khichdi", "Kadhi", "Fresh Salad"], note: "Light and easy midday plate" },
  { day: "Thursday", slot: "Dinner", items: ["Veg Pulao", "Chana Masala", "Raita"], note: "Flavor-first comfort combo" },
  { day: "Friday", slot: "Lunch", items: ["2 Rotis + Rice", "Dal Fry", "Mixed Veg"], note: "Balanced end-of-week menu" },
  { day: "Saturday", slot: "Dinner", items: ["Lemon Rice", "Sambar", "Curd"], note: "Weekend-friendly light dinner" },
];

export type Partner = { name: string; headline: string; blurb: string; tags: string[]; kind: "veg" | "nonveg" | "mixed" };
export const partners: Partner[] = [
  { name: "Vaishnavi Bhojnalya", headline: "Trusted for daily subscriptions", blurb: "Popular for consistent home-style meals with dependable lunch and dinner service.", tags: ["Veg", "Home-style", "Lunch + Dinner"], kind: "veg" },
  { name: "Meat Maratha", headline: "Known for flavor variety", blurb: "Known for flavorful meal options and quality-focused preparation for daily dining.", tags: ["Non-veg", "Special meals", "Quality"], kind: "nonveg" },
  { name: "Jay Bhawani Bhojnalya", headline: "Value-driven meal plans", blurb: "Trusted by students and professionals for affordable, filling, and timely meal plans.", tags: ["Budget", "Thali", "Timely service"], kind: "mixed" },
  { name: "Renuka Bhojnalya", headline: "Hygiene-focused operations", blurb: "Reliable daily mess service with hygienic cooking and customer-friendly support.", tags: ["Daily meals", "Hygiene", "Support"], kind: "mixed" },
  { name: "Aggrocoss Messwala", headline: "Everyday meal reliability", blurb: "Trusted for simple daily meal plans with filling portions and dependable service timing.", tags: ["Daily meals", "Mess service", "Reliable"], kind: "mixed" },
  { name: "Shayadri Dalbati & Nashta Center", headline: "Breakfast and comfort favorites", blurb: "Known for dalbati, nashta options, and approachable meal choices that work well for repeat orders.", tags: ["Nashta", "Dalbati", "Breakfast"], kind: "veg" },
  { name: "Sai Annapurana", headline: "Home-style meal consistency", blurb: "Preferred for straightforward veg meals, steady quality, and dependable lunch and dinner service.", tags: ["Veg", "Home-style", "Lunch + Dinner"], kind: "veg" },
  { name: "Food Adda Veg Restaurant", headline: "Restaurant-style veg variety", blurb: "Offers familiar vegetarian favorites with dependable portions and flexible everyday meal options.", tags: ["Veg", "Restaurant-style", "Variety"], kind: "veg" },
];

export const problem = {
  msp: {
    title: "Meal Service Providers",
    text: "The mess industry is largely unorganized, leaving small providers without systems, visibility, or predictable income.",
  },
  consumer: {
    title: "Consumers",
    text: "Students and working professionals need affordable, consistent meals within a fixed monthly budget.",
  },
  solution:
    "Khana Anywhere connects diners with verified mess providers through one simple subscription. We help providers improve quality, reach more customers, and grow revenue with training and support.",
  points: ["Verified kitchens & quality checks", "Flexible plans for every routine", "Training & growth support for partners", "Dedicated local support"],
};

export const steps = [
  { title: "Browse nearby mess options", text: "Explore verified kitchens, compare meal menus, and shortlist what matches your taste and budget." },
  { title: "Login & set preferences", text: "Sign in with your phone number and set meal timing, location, and plan preference in seconds." },
  { title: "Pick a plan & confirm", text: "Select daily, one-time, or monthly plans and confirm your booking with transparent pricing." },
  { title: "Receive meals daily", text: "Enjoy reliable homely meals with quality checks, support, and easy in-app plan management." },
];

export const appScreens = [
  { src: "/images/screenshot-1.jpg", title: "Select a mess", text: "Choose from verified nearby mess partners in your area." },
  { src: "/images/screenshot-2.jpg", title: "Recharge your wallet", text: "Top up once and get discounts on your daily meals." },
  { src: "/images/screenshot-3.jpg", title: "Book and walk-in", text: "Subscribe with the mess and pay as you go." },
  { src: "/images/screenshot-4.jpg", title: "Pick a membership", text: "Gold and Silver memberships with extra savings." },
  { src: "/images/screenshot-5.jpg", title: "Add a subscription", text: "Choose frequency, meal type and start date." },
  { src: "/images/screenshot-6.jpg", title: "Compare menus", text: "Check meal options, pricing and provider ratings." },
  { src: "/images/screenshot-7.jpg", title: "Confirm booking", text: "Dine-in or delivery — review and confirm." },
  { src: "/images/screenshot-8.jpg", title: "Track your wallet", text: "Memberships, balance and plans in one place." },
];

export const features = [
  { icon: "coupon", title: "Digital meal coupons", text: "No more paper cards. Every meal is tracked in-app." },
  { icon: "wallet", title: "Pay as you go", text: "Top up your wallet and pay per meal." },
  { icon: "store", title: "100+ messes", text: "One membership, many kitchens to choose from." },
  { icon: "sun", title: "Daily meals", text: "Built for everyday lunch and dinner routines." },
  { icon: "home", title: "Homely-cooked only", text: "Real ghar ka khana, not fast food." },
  { icon: "box", title: "Many meal packages", text: "Daily, 15-day and monthly options." },
  { icon: "shield", title: "Verified messes", text: "Every partner is checked before going live." },
  { icon: "spark", title: "Quality ensured", text: "Ongoing hygiene and taste audits." },
];

export const comparison = {
  without: ["Limited options and inconsistent quality", "No clear pricing or subscription flexibility", "Hard to find reliable mess providers", "Unpredictable schedules and support"],
  with: ["Verified providers with quality checks", "Clear plans that fit your budget", "Multiple options in one subscription", "Consistent meals and responsive support"],
};

export type Pkg = {
  id: string;
  badge: string;
  name: string;
  category: "monthly" | "daily";
  price: number;
  pitch: string;
  tiffin: string;
  contents: string[];
  stats: { value: string; label: string }[];
  perks: string[];
  featured?: boolean;
};
export const packages: Pkg[] = [
  {
    id: "budget",
    badge: "Budget pack",
    name: "Half-month mess",
    category: "monthly",
    price: 1200,
    pitch: "Balanced plan for shorter monthly cycles.",
    tiffin: "Smart Tiffin",
    contents: ["Roti + Rice / Khichdi", "Dal + Rotating Sabji", "Weekend Special Options"],
    stats: [{ value: "15", label: "Days" }, { value: "30", label: "Meals" }],
    perks: ["Lower monthly spend", "Balanced daily menu", "Weekend upgrade options"],
  },
  {
    id: "monthly",
    badge: "Best value",
    name: "Monthly mess",
    category: "monthly",
    price: 2400,
    pitch: "Perfect for daily lunch and dinner routines.",
    tiffin: "Full Tiffin",
    contents: ["Soft Roti Basket", "Dal + Seasonal Sabji", "Rice + Salad + Pickle"],
    stats: [{ value: "30", label: "Days" }, { value: "60", label: "Meals" }],
    perks: ["Verified kitchens only", "Flexible meal timing", "Priority support access"],
    featured: true,
  },
  {
    id: "once",
    badge: "Quick pick",
    name: "One-time meal",
    category: "daily",
    price: 50,
    pitch: "Great when you need a quick homely meal.",
    tiffin: "Quick Tiffin",
    contents: ["Roti / Chapati", "Rice + Dal", "Sabji + Taste Add-on"],
    stats: [{ value: "1", label: "Order" }, { value: "4", label: "Items" }],
    perks: ["Instant booking flow", "Zero long commitment", "Pocket-friendly pricing"],
  },
];

export const trust = [
  { icon: "shield", title: "Verified providers", text: "Quality checks and hygiene standards." },
  { icon: "clock", title: "On-time meals", text: "Reliable delivery you can count on." },
  { icon: "wallet", title: "Budget friendly", text: "Flexible plans for every routine." },
  { icon: "heart", title: "Support & safety", text: "Local support with real accountability." },
];

export const endorsements = [
  { quote: "Affordable, homely meals with a plan that finally fits my schedule.", by: "Sanchi Kharat", role: "Subscriber" },
  { quote: "Great options and reliable service. It makes daily meals stress-free.", by: "Aurangabad Insider", role: "Local media" },
  { quote: "DeAsra Foundation recognizes Abhilash Goje as Entrepreneur Excellence Award 2023 winner for building Khana Anywhere and improving access to homely meals.", by: "DeAsra Foundation", role: "Award 2023" },
  { quote: "In this NSBT interaction, Abhilash Goje shares startup opportunities, practical founder lessons, and the journey behind Khana Anywhere.", by: "Nath School of Business & Technology", role: "Founder talk" },
];

export type Review = { name: string; meta: string; rating: number; text: string };
export const reviews: Review[] = [
  { name: "Devendra Sonawane", meta: "3 weeks ago", rating: 5, text: "Home food taste, hygiene & service are absolutely perfect. Even in a busy schedule, you get hot & fresh food. App interface is smooth and tracking feature is very useful." },
  { name: "Vitthal Sangale", meta: "May 2025", rating: 5, text: "Consistently reliable. UI is smooth, food options are plenty. Real-time tracking feature and regular discounts are a nice bonus. Customer support is also helpful. Highly recommend!" },
  { name: "Vindo Aglave", meta: "Sep 2025", rating: 5, text: "Recommended to all bachelors. One membership with multiple mess access is the best feature in this app. Try it at least once." },
  { name: "Ajay Paikrao", meta: "3 weeks ago", rating: 5, text: "Too much beneficial for students. Excellent application for students who are seeking mess in Sambhajinagar." },
  { name: "Krushna Shere", meta: "2 months ago", rating: 5, text: "Easy to use with a clean interface, ordering food is quick and hassle-free. Great variety with timely delivery and good pricing." },
  { name: "Pramod Napte", meta: "a month ago", rating: 5, text: "I am new in Chh. Sambhajinagar. I didn't know about mess and hotels but my friend told me about Khana Anywhere and it helped me a lot. Thanks!" },
  { name: "Aditya Awachar", meta: "Mar 2026", rating: 4, text: "Best app for dinner at lower rates. Affordable, convenient and easy to use. Really helpful for working professionals and students." },
  { name: "Aditya Suradkar", meta: "Mar 2026", rating: 4, text: "Excellent app for hostel boys. Very easy to find a good mess near your location. Simple and straightforward. Highly recommended." },
  { name: "Sharad Pawar", meta: "Mar 2026", rating: 4, text: "Super app for multiple mess options. One place to find and compare all mess services in the city. Very helpful for daily meal planning." },
];

export const press = [
  { outlet: "Pudhari", tag: "Startup", headline: "बालग्राम का अभिलाष देतोय खाना एनीवेअर", img: "/images/press-pudhari-press.jpg" },
  { outlet: "Divya Marathi", tag: "Event", headline: "शहरात शिवजयंतीनिमित्ताने रील मेकिंग स्पर्धे", img: "/images/press-divya-marathi-press.jpg" },
  { outlet: "Lokmat", tag: "Incubation", headline: "बजाज इन्क्युबेशन सेंटरमार्फत स्टार्टअप", img: "/images/press-lokmat-press-1.jpg" },
  { outlet: "Lokmat", tag: "Feature", headline: "इन्क्युबेशन सेंटर देईल संकल्पनांना चालना", img: "/images/press-lokmat-press-2.jpg" },
];

export const stats = [
  { value: 500, suffix: "+", label: "Mess partners" },
  { value: 2, suffix: " lakh+", label: "Meals served" },
  { value: 10, suffix: "k+", label: "App downloads" },
  { value: 4.8, suffix: "★", label: "Play Store rating", decimals: 1 },
];

export const team = [
  { name: "Abhilash Goje", role: "CEO & Founder", img: "/images/team-abhilash.jpg", bio: "Built Khana Anywhere from firsthand experience running a mess business in Aurangabad.", skills: ["Strategic Leadership", "Food Operations", "Customer Focus"] },
  { name: "Jeevan Thul", role: "Mentor — Technology & Product", img: "/images/team-jeevan.jpg", bio: "Leads product architecture and technology operations with a strong social-impact mindset.", skills: ["Product Engineering", "Impact Programs", "Operations"] },
  { name: "Mudit Raniwala", role: "Mentor — Business Strategy", img: "/images/team-mudit.jpg", bio: "President of Technocraft Industries, spearheading the global formwork division with more than 25 years of leadership and strategic expertise.", skills: ["Formwork Leadership", "Business Initiatives", "Global Growth"] },
  { name: "Dr. Niwruti Gajbhare", role: "Mentor — Institutional Leadership", img: "/images/team-niwruti.jpg", bio: "Deputy Registrar at Maharashtra National Law University, Chhatrapati Sambhajinagar, and President of Rotary Club Aurangabad East.", skills: ["Higher Education", "Institutional Leadership", "Community Service"] },
];

export const audiences = [
  { title: "For diners", text: "Compare nearby mess options, pick a plan, and get consistent meals without the daily hassle." },
  { title: "For partners", text: "Grow visibility and orders with tools, training, and quality standards that customers trust." },
  { title: "For communities", text: "Better hygiene, fair pricing, and dependable food access for students and professionals." },
];

export const faqs = [
  { q: "How do I subscribe to a monthly mess plan?", a: "Download the app, choose a provider, and pick a monthly plan that fits your schedule." },
  { q: "Can I order a one-time meal?", a: "Yes. You can place a one-time order or switch between daily and monthly plans anytime." },
  { q: "Are the mess providers verified?", a: "All partners go through verification and quality checks to maintain hygiene and consistency." },
  { q: "What if I need support?", a: "Our support team is available to help with plans, issues, or feedback directly inside the app." },
  { q: "Which areas do you serve?", a: "We're live in selected areas of Aurangabad (Chh. Sambhajinagar) and add new localities as verified partners onboard. Area requests directly influence upcoming launches." },
];
