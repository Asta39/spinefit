import type { Loop } from "./site";

// The two treatments that have a price but are not a condition. General
// guidance written as a first draft: a Spinefit physiotherapist must read and
// correct it before launch.
export type Treatment = {
  slug: string;
  visitId: string; // the matching row in `visits`, for the price
  title: string;
  summary: string;
  lead: string;
  loop: Loop;
  cta: { label: string; href: "book" | "whatsapp"; message?: string };
  whoTitle: string;
  who: string[];
  steps: { title: string; body: string }[];
  knowTitle: string;
  know: string[];
  urgent: { title: string; lead: string; signs: string[] };
  faqs: { q: string; a: string }[];
};

export const treatments: Treatment[] = [
  {
    slug: "chest-physiotherapy",
    visitId: "chest",
    title: "Chest physiotherapy",
    summary: "Breathing exercises and techniques that help clear the chest and make breathing easier.",
    lead: "Chest physiotherapy helps loosen and clear mucus from the lungs and teaches you to breathe more easily. It is given alongside your medical care, so it needs a referral from your doctor.",
    loop: "chest",
    cta: { label: "Ask about chest physiotherapy", href: "whatsapp", message: "Hello Spinefit, I'd like to ask about chest physiotherapy. I have a referral from my doctor." },
    whoTitle: "Who it can help",
    who: [
      "People recovering from a chest infection or pneumonia",
      "People with a long-term lung condition who struggle to clear mucus",
      "People who have had chest or abdominal surgery",
      "Children with chest conditions, when their doctor advises it",
    ],
    steps: [
      { title: "We read your referral", body: "Your doctor's letter tells us the diagnosis and anything we should be careful about." },
      { title: "We check your breathing", body: "How you breathe at rest and with effort, your cough, and how easily you bring mucus up." },
      { title: "Clearing and breathing techniques", body: "Positions, breathing exercises and hands-on techniques that help move and clear mucus." },
      { title: "A routine for home", body: "A short set of breathing exercises to do between visits, and how to pace yourself." },
    ],
    knowTitle: "Before you come",
    know: [
      "Bring your doctor's referral letter. We cannot start without it.",
      "Bring any chest X-rays or reports, and a list of your medicines.",
      "Bring your inhaler if you use one.",
      "Avoid a heavy meal in the hour before your visit.",
    ],
    urgent: {
      title: "When to go to hospital",
      lead: "Chest physiotherapy is not emergency care. Go to a hospital straight away if you or your child has:",
      signs: [
        "Severe shortness of breath, or struggling to speak in full sentences",
        "Lips or fingertips turning blue or grey",
        "Chest pain or tightness that does not ease",
        "Coughing up blood",
        "A high fever with fast or laboured breathing",
      ],
    },
    faqs: [
      { q: "Why do I need a referral?", a: "Chest problems have many causes, and some need medicine or tests first. Your doctor's referral tells us that physiotherapy is right for you and what to watch for." },
      { q: "Does it hurt?", a: "It should not. Some techniques make you cough, which is part of clearing the chest, and you can rest whenever you need to." },
      { q: "Can it be done at home?", a: "Ask us. Home visits are available for people who cannot travel, and your physiotherapist will say whether it suits your situation." },
    ],
  },
  {
    slug: "dry-cupping",
    visitId: "cupping",
    title: "Dry cupping",
    summary: "Cups placed on the skin create gentle suction over tight or sore muscles.",
    lead: "In dry cupping, cups are placed on the skin and gentle suction lifts the tissue underneath. People often choose it for tight, aching muscles in the back, neck and shoulders. The skin is not cut.",
    loop: "cupping",
    cta: { label: "Book dry cupping", href: "book" },
    whoTitle: "What people come for",
    who: [
      "Tight or aching muscles in the back, neck or shoulders",
      "Stiffness after long days at a desk or behind the wheel",
      "Sore muscles after sport or training",
      "As part of a wider physiotherapy plan, when your physiotherapist suggests it",
    ],
    steps: [
      { title: "A few questions first", body: "Your physiotherapist asks about your health, your skin and any medicines, to check cupping suits you." },
      { title: "The cups go on", body: "Cups are placed over the tight area and suction is applied. It feels like a firm pull, not a sharp pain." },
      { title: "They stay for a few minutes", body: "You lie still and relax while the cups are on. Tell your physiotherapist if any cup feels too strong." },
      { title: "The cups come off", body: "The skin may look red or show round marks. Your physiotherapist tells you how to look after the area." },
    ],
    knowTitle: "Good to know",
    know: [
      "Round marks are common. They are not burns, and they usually fade over several days.",
      "The area can feel tender or warm for a day or so.",
      "Drink water afterwards and keep the area covered and warm.",
      "Wear clothes that let us reach the area easily.",
    ],
    urgent: {
      title: "Tell us first if",
      lead: "Cupping does not suit everyone. Tell your physiotherapist before your visit if any of these apply, so they can advise you:",
      signs: [
        "You take blood-thinning medicine or bruise very easily",
        "You are pregnant",
        "The skin over the area is broken, sunburnt, infected or has a rash",
        "You have a bleeding disorder, or a condition that affects how your skin heals",
        "You have a fever or feel unwell on the day",
      ],
    },
    faqs: [
      { q: "Does cupping hurt?", a: "Most people feel a strong pulling sensation rather than pain. The suction can be eased at any time, so say if it is too much." },
      { q: "How long do the marks last?", a: "It varies from person to person. They usually fade over several days, and sometimes take a little longer." },
      { q: "Do I need an assessment first?", a: "You can book dry cupping directly. If you have an injury or pain you do not understand, start with an assessment so your physiotherapist can find the cause." },
    ],
  },
];
