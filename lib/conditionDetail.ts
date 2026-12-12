// The longer sections on each condition page. This is general physiotherapy
// guidance written as a first draft: a Spinefit physiotherapist must read and
// correct it before launch.

export type ConditionDetail = {
  // What treatment may involve.
  treatment: { title: string; body: string }[];
  // What someone can do before or between visits.
  home: string[];
  // Signs that need a doctor or a hospital before physiotherapy.
  urgent: { lead: string; signs: string[] };
  faqs: { q: string; a: string }[];
};

export const conditionDetail: Record<string, ConditionDetail> = {
  "back-and-neck-pain": {
    treatment: [
      { title: "Hands-on treatment", body: "Joint and soft-tissue techniques to ease stiffness and settle pain, so that moving becomes easier." },
      { title: "Exercises that fit you", body: "A short set of movements chosen for your back or neck, shown to you and practised in the session." },
      { title: "Traction, when it suits", body: "Your physiotherapist may recommend traction. It is included in your first visit when they do." },
      { title: "Changes to your day", body: "How you sit, lift, drive and sleep, and small changes that take load off the sore area." },
    ],
    home: [
      "Keep moving gently. Short walks usually help more than bed rest.",
      "Change position often. Stand up from the desk every half hour or so.",
      "Use heat or a warm shower if it eases the stiffness.",
      "Ease off the movements that sharply worsen the pain, without stopping everything.",
    ],
    urgent: {
      lead: "Most back and neck pain is not serious. Go to a doctor or a hospital straight away if you have any of these:",
      signs: [
        "New trouble passing urine or controlling your bladder or bowels",
        "Numbness around your genitals, buttocks or inner thighs",
        "Weakness in both legs, or a leg or arm that is quickly getting weaker",
        "Pain after a serious fall or a road accident",
        "Fever, unexplained weight loss, or a history of cancer with new back pain",
      ],
    },
    faqs: [
      { q: "Do I need a scan before I come?", a: "Usually not. Most back and neck pain can be assessed by examining how you move. If your physiotherapist thinks a scan or a doctor's opinion is needed, they will tell you." },
      { q: "Should I rest until it settles?", a: "Long rest tends to slow recovery. Gentle movement within what you can manage is usually better, and your physiotherapist will show you how much." },
      { q: "Will it come back?", a: "It can. Part of your plan is knowing what sets it off and what to do early, so a flare-up is shorter and less worrying." },
    ],
  },
  "knee-and-sports-injuries": {
    treatment: [
      { title: "Settling the joint", body: "Advice and treatment to bring down swelling and pain in the first days, so the joint can start moving again." },
      { title: "Getting movement back", body: "Hands-on work and guided exercises to restore how far the joint bends and straightens." },
      { title: "Building strength", body: "Exercises that load the injured area in steps, compared against your other side." },
      { title: "Back to your sport", body: "Running, jumping and turning drills matched to your sport, added when the joint is ready." },
    ],
    home: [
      "For a fresh injury, ease off, raise the limb and use a cold pack wrapped in cloth for short spells.",
      "Keep the joint moving gently within what is comfortable.",
      "Avoid heat, hard massage and alcohol in the first couple of days after an injury.",
      "Walk normally if you can. If you cannot put weight on it, see a doctor first.",
    ],
    urgent: {
      lead: "See a doctor or go to a hospital first if:",
      signs: [
        "You cannot put any weight on the leg, or the limb looks out of shape",
        "The joint swelled up within an hour or two of the injury",
        "The knee is locked and will not straighten",
        "Your calf is hot, swollen and painful",
        "There is numbness, or the foot or hand has turned cold or pale",
      ],
    },
    faqs: [
      { q: "How soon after an injury should I come?", a: "Within the first few days is fine for most sprains and strains. Early advice often shortens the time off sport." },
      { q: "Can I keep training?", a: "Often you can keep some training going. Your physiotherapist will tell you what to pause, what to keep and what to swap in." },
      { q: "Do you see people who are not athletes?", a: "Yes. A knee that hurts on the stairs is treated the same way as one that hurts on the pitch." },
    ],
  },
  "after-surgery": {
    treatment: [
      { title: "Following your surgeon's plan", body: "We read your surgeon's instructions first and keep to any limits on movement and weight-bearing." },
      { title: "Swelling and movement", body: "Gentle techniques and exercises to manage swelling and get the joint moving within what is allowed." },
      { title: "Strength and walking", body: "Rebuilding the muscles around the operated area, and walking well with or without an aid." },
      { title: "Daily tasks", body: "Stairs, getting in and out of a car, dressing and returning to work, practised until they feel safe." },
    ],
    home: [
      "Do the exercises you were given, little and often, as instructed.",
      "Keep to your surgeon's limits, even on days when it feels better.",
      "Raise the limb when resting if you were told to, to help the swelling.",
      "Bring your discharge letter and any instructions to your first visit.",
    ],
    urgent: {
      lead: "Contact your surgeon or go to a hospital straight away if:",
      signs: [
        "The wound becomes red, hot, more swollen, or starts to leak",
        "You have a fever or feel unwell",
        "Your calf becomes painful, swollen or hot",
        "You have chest pain or sudden shortness of breath",
        "Pain suddenly becomes severe, or the joint gives way after a fall",
      ],
    },
    faqs: [
      { q: "When should I start physiotherapy?", a: "That depends on your operation and your surgeon. Many people start within days or weeks. If you are unsure, ask your surgeon or message us with what you had done." },
      { q: "Can I come before my operation?", a: "Yes. Building strength and practising your exercises beforehand can make the weeks after surgery easier." },
      { q: "Can you treat me at home?", a: "Yes. Home visits are available if travelling is hard in the first weeks. Tell us your area when you book." },
    ],
  },
  "stroke-and-neurological-care": {
    treatment: [
      { title: "Practising real tasks", body: "Sitting, standing, stepping and reaching, repeated in ways that match what you need at home." },
      { title: "Balance and walking", body: "Work on steadiness, turning and walking, with or without a stick or frame." },
      { title: "Arm and hand", body: "Exercises and positions to help the affected arm and hand take part in everyday tasks." },
      { title: "Showing the family", body: "We teach the people at home how to help safely, and what to practise between visits." },
    ],
    home: [
      "Practise little and often. Several short sessions usually work better than one long one.",
      "Keep the home clear of loose rugs and clutter to lower the risk of a fall.",
      "Support the affected arm when sitting, and avoid pulling on it.",
      "Write down what has changed since the last visit, good or bad, and bring it with you.",
    ],
    urgent: {
      lead: "A new stroke is an emergency. Go to a hospital straight away if someone suddenly has:",
      signs: [
        "A face that droops on one side",
        "An arm or leg that goes weak or numb",
        "Slurred or confused speech, or trouble understanding",
        "Sudden loss of vision, severe headache or loss of balance",
      ],
    },
    faqs: [
      { q: "How soon after a stroke can physiotherapy start?", a: "Once the doctors say the person is medically stable. Starting early is generally encouraged, and your physiotherapist will work with what the hospital has advised." },
      { q: "Is it too late if the stroke was a long time ago?", a: "Improvement is usually fastest early on, but people can still make gains later with regular practice. An assessment will show what is realistic." },
      { q: "Can you come to the house?", a: "Yes. Home visits are often the better choice early on, and we can see how the person manages in their own space." },
    ],
  },
  "childrens-development": {
    treatment: [
      { title: "Play with a purpose", body: "Treatment looks like play. Each game is chosen to practise a movement your child is working towards." },
      { title: "Strength and balance", body: "Activities that build the trunk, hips and legs for sitting, crawling, standing and walking." },
      { title: "Positions and handling", body: "How to hold, carry and position your child so that everyday care helps their movement." },
      { title: "A plan for home", body: "A few simple activities to fit into the day, and what to look for before the next visit." },
    ],
    home: [
      "Give your baby time on their tummy while awake and watched, a little at a time.",
      "Let your child move on the floor rather than spending long spells in seats and walkers.",
      "Follow your child's pace. Short, happy practice works better than long sessions.",
      "Bring your child's clinic card and any doctor's letters to the first visit.",
    ],
    urgent: {
      lead: "See your child's doctor promptly if:",
      signs: [
        "Your child loses a skill they already had",
        "One side of the body moves much less than the other",
        "Your baby feels very stiff or very floppy",
        "There are seizures, or feeding and breathing are a worry",
      ],
    },
    faqs: [
      { q: "My child is a little late. Should I wait and see?", a: "Children develop at different speeds, and many catch up. If you are worried, an assessment gives you a clear picture and something to do rather than only waiting." },
      { q: "Do I stay in the room?", a: "Yes. A parent or carer stays for the whole visit and takes part, because most of the progress happens at home." },
      { q: "Do I need a referral?", a: "No. You can book directly. If your child's doctor has written a letter, bring it along." },
    ],
  },
};
