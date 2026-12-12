// Every clinic fact on the website lives here. A value of null means the
// owner has not confirmed it yet, and the site leaves that detail out.
export const site = {
  name: "Spinefit",
  url: "https://spinefit.co.ke",
  tagline: "Physiotherapy at GNF Mall, Karen",
  phoneDisplay: "0181 843 045",
  phoneHref: "tel:+254181843045",
  // To confirm: the number the clinic answers WhatsApp on.
  whatsappNumber: "254181843045",
  address: {
    line1: "GNF Mall, second floor, unit F 205",
    line2: "Karen-Ngong Road, Nairobi",
    short: "Second floor, GNF Mall",
  },
  mapsQuery: "Spinefit Physiotherapy GNF Mall Karen Ngong Road Nairobi",
  // Monday to Saturday hours are taken from the clinic's Google listing and
  // still need the owner's confirmation. Google lists Sunday as closed.
  hours: {
    monFri: "8:00 to 17:00",
    saturday: "9:00 to 16:00",
    sunday: "9:00 to 15:00, by booking only",
  },
  // Opening and closing hour for each day, Sunday first. The booking form
  // offers a start time on each hour in between.
  open: [[9, 15], [8, 17], [8, 17], [8, 17], [8, 17], [8, 17], [9, 16]] as [number, number][],
  parking: null as string | null,
  reviews: {
    rating: "5.0",
    count: 14,
    // Paste real Google reviews here, word for word and with the reviewer's
    // permission. The home page shows them as soon as this list has any.
    quotes: [] as { name: string; text: string }[],
  },
  replyPromise: "We reply on WhatsApp within 15 minutes during opening hours",
};

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`;
export const mapsEmbed = `https://www.google.com/maps/embed?origin=mfe&pb=!1m2!2m1!1s${encodeURIComponent(site.mapsQuery)}`;

export function whatsappUrl(message = "Hello Spinefit, I'd like to book a physiotherapy visit.") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type Visit = { id: string; name: string; note?: string; price: string; bookable: boolean; about: string };

export const visits: Visit[] = [
  { id: "assessment", name: "Assessment and first treatment", note: "Where every new patient starts", price: "KES 3,500", bookable: true, about: "Where every new patient starts. Your physiotherapist asks about the problem, examines how you move and gives your first treatment in the same visit. Traction is included when they recommend it." },
  { id: "follow-up", name: "Follow-up session", note: "For people already in treatment", price: "KES 3,500", bookable: true, about: "For people already in treatment at Spinefit. Each visit continues your plan and moves it on as you improve." },
  { id: "cupping", name: "Dry cupping", price: "KES 2,500", bookable: true, about: "Cups are placed on the skin to create gentle suction over tight or sore muscles. It can leave round marks that fade over several days. Ask your physiotherapist whether it suits you." },
  { id: "home", name: "Home visit", note: "Your physio comes to you", price: "from KES 4,500", bookable: true, about: "Your physiotherapist comes to you, for people who cannot travel easily: after an operation, after a stroke, or with a young child. The price depends on where you live." },
  { id: "chest", name: "Chest physiotherapy", note: "Needs a doctor's referral", price: "KES 3,000", bookable: false, about: "Breathing exercises and techniques that help clear the chest. Because it is given alongside medical care, it needs a referral from your doctor." },
];

export type Loop = "stretch" | "table" | "knee" | "desk" | "surgery" | "stroke" | "child" | "message" | "plan" | "chest" | "cupping";

export const loops: Record<Loop, { alt: string; ratio: string }> = {
  stretch: { alt: "A person stretching with both arms overhead, swaying slowly", ratio: "1 / 1" },
  table: { alt: "A physiotherapist working on the back of a patient lying on a treatment table", ratio: "4 / 3" },
  knee: { alt: "A person sitting on a stool, slowly bending and straightening one knee", ratio: "1 / 1" },
  desk: { alt: "A person at a laptop slowly rolling their head to ease a stiff neck", ratio: "1 / 1" },
  surgery: { alt: "A man on two crutches with a knee brace, gently bending and lifting his knee", ratio: "1 / 1" },
  stroke: { alt: "An older man with a walking stick practising a step while a physiotherapist supports his arm and back", ratio: "1 / 1" },
  child: { alt: "A physiotherapist kneeling and holding a toddler's hands as the child practises a step", ratio: "1 / 1" },
  message: { alt: "A woman tapping a message on her phone, a speech bubble beside it", ratio: "1 / 1" },
  plan: { alt: "A man walking with a sports bag, glancing at a sheet of paper in his hand", ratio: "1 / 1" },
  chest: { alt: "A seated patient breathing slowly while a physiotherapist rests both hands on her upper back", ratio: "1 / 1" },
  cupping: { alt: "A patient lying face down with cups on her upper back while a physiotherapist places another", ratio: "1 / 1" },
};

export type Condition = {
  slug: string;
  nav: string;
  title: string;
  summary: string;
  lead: string;
  loop: Loop;
  sounds: string[];
  checks: string[];
  cta: string;
};

// Clinical wording below is a first draft and must be read by a Spinefit
// physiotherapist before launch.
export const conditions: Condition[] = [
  {
    slug: "back-and-neck-pain",
    nav: "Back and neck pain",
    title: "Back and neck pain",
    summary: "A stiff neck from the desk, a back that won't settle, pain that travels down an arm or leg.",
    lead: "Most back and neck pain eases with the right movement and a plan you can keep up. We start by finding out what sets yours off.",
    loop: "desk",
    sounds: [
      "Your back aches after sitting, driving or lifting",
      "Your neck is stiff in the morning or by the end of the working day",
      "Pain, pins and needles or numbness travel into an arm or a leg",
      "It keeps coming back, and rest alone has not fixed it",
    ],
    checks: ["How you bend, sit, stand and lift", "How far your neck turns and tilts", "Strength and feeling in your arms and legs", "Your desk, your car seat and how you sleep"],
    cta: "Book for back or neck pain",
  },
  {
    slug: "knee-and-sports-injuries",
    nav: "Knee and sports injuries",
    title: "Knee and sports injuries",
    summary: "Sprains, strains and sore knees, and a plan for getting back to your sport.",
    lead: "Whether it happened on the pitch or on the stairs, we look at how the joint moves and loads, then build it back up in steps.",
    loop: "knee",
    sounds: [
      "A knee that hurts on stairs, squats or after a run",
      "A sprained ankle, a pulled muscle or a sore shoulder from training",
      "A joint that swells, clicks or gives way",
      "You are back to training, but not back to how it was",
    ],
    checks: ["How you squat, step, land and change direction", "Swelling, and how far the joint moves", "Strength, side against side", "What your sport or your work asks of it"],
    cta: "Book for a knee or sports injury",
  },
  {
    slug: "after-surgery",
    nav: "After surgery",
    title: "Physiotherapy after surgery",
    summary: "Getting moving again after an operation, alongside your surgeon's advice.",
    lead: "After a joint replacement, a ligament repair or spinal surgery, the weeks that follow matter. We work to your surgeon's instructions and at your pace.",
    loop: "surgery",
    sounds: [
      "You have had, or are booked for, a knee, hip, shoulder or spinal operation",
      "The joint is stiff and swollen, and you are unsure how much to do",
      "You were given exercises and want someone to check you are doing them right",
      "Walking, stairs or getting dressed is still hard",
    ],
    checks: ["Your surgeon's instructions and any limits on movement", "The wound, swelling and pain", "How far the joint moves and how strong it is", "Walking, stairs and the tasks you need at home"],
    cta: "Book physiotherapy after surgery",
  },
  {
    slug: "stroke-and-neurological-care",
    nav: "Stroke and neurological care",
    title: "Stroke and neurological care",
    summary: "Standing, stepping, turning and the everyday tasks that got hard.",
    lead: "After a stroke or with a condition that affects the nerves, steady and regular practice helps. We work with you and your family on the movements that matter most at home.",
    loop: "stroke",
    sounds: [
      "Weakness or stiffness on one side after a stroke",
      "Balance that is unsteady, or a fear of falling",
      "Trouble getting out of a chair, walking or using a hand",
      "A family member who wants to help and needs to know how",
    ],
    checks: ["Sitting, standing and balance", "Walking, turning and any walking aid", "Arm and hand use in everyday tasks", "What the family can safely practise at home"],
    cta: "Book a neurological assessment",
  },
  {
    slug: "childrens-development",
    nav: "Children's development",
    title: "Children's development",
    summary: "Sitting, crawling, walking and coordination, at your child's pace.",
    lead: "If your child is late to sit, crawl or walk, or moves differently from other children, an assessment can show what is going on and what will help.",
    loop: "child",
    sounds: [
      "Your baby is late to hold their head up, roll, sit or crawl",
      "Your child walks on their toes, trips often or tires quickly",
      "A doctor has mentioned delayed milestones or low muscle tone",
      "You have been given a diagnosis and want a plan for movement",
    ],
    checks: ["How your child moves and plays", "Muscle tone, strength and balance", "Milestones for their age", "Games and positions you can use at home"],
    cta: "Book a children's assessment",
  },
];

export const faqs = [
  { q: "What happens at my first visit?", a: "Your physiotherapist asks about the pain and your daily life, looks at how you move, and gives your first treatment the same day. You leave with a plan you have agreed together." },
  { q: "How many sessions will I need?", a: "It depends on what the assessment finds. Your physiotherapist will suggest a plan at the end of your first visit, and you decide together." },
  { q: "Do I need a doctor's referral?", a: "Chest physiotherapy needs a referral from your doctor. For anything else, message or call us and we will tell you what to bring." },
  { q: "Can a physiotherapist come to my home?", a: "Yes. Home visits start from KES 4,500, depending on where you live. Tell us your area when you book." },
  { q: "What if I need to change my time?", a: "Reply to your WhatsApp confirmation or call the clinic, and we will find another time." },
];
