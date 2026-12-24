export const EVENT_CONFIG = {
  brand: "Viskal",
  title: "Viskal End Year Party",
  year: "2026",
  dateLabel: "Wed, 30 December 2026",
  placeLabel: "Viskal Office",
  rundownLabel: "13.00 – 17.30",
  dressCodeLabel: "Pajamas / Sleepwear",
  rundown: [
    {
      time: "13.00 – 13.15",
      title: "Team Grouping and Briefing",
      accent: "sky" as const,
    },
    {
      time: "13.15 – 14.45",
      title: "HR Session and Games",
      accent: "sun" as const,
    },
    {
      time: "14.45 – 15.45",
      title: "Employee and Division Session",
      accent: "sky" as const,
    },
    {
      time: "15.45 – 16.30",
      title: "Gift Exchange",
      accent: "blush" as const,
    },
    {
      time: "16.30 – 16.40",
      title: "Closing and Photo Session",
      accent: "sky" as const,
    },
    {
      time: "16.40 – 17.30",
      title: "Makan-makan till drop",
      accent: "sun" as const,
    },
  ],
  introParagraph1:
    "Time flies so fast!! Through all the challenges, little wins, and countless Viskal moments, we've made it through another year together!!",
  introParagraph2:
    "Before we officially close the year, let's celebrate another year of growing and working together!",
  giftExchange: {
    priceRange: "IDR 75,000 – IDR 100,000",
    priceNote: "NO MORE, NO LESS!",
    criteria: [
      {
        number: 1,
        title: "Price Range: IDR 75,000 – IDR 100,000",
        detail:
          "The gift should be priced between IDR 75,000 – IDR 100,000. NO MORE, NO LESS!",
      },
      {
        number: 2,
        title: "One Single Item Only",
        detail:
          "The gift must consist of one single item only, not a combination of multiple items.",
      },
      {
        number: 3,
        title: "Unisex Item",
        detail:
          "The item must be unisex, meaning it can be used by both men and women.",
      },
      {
        number: 4,
        title: "Practical, Useful & Durable",
        detail:
          "The gift should be practical, useful, and durable for long-term use, rather than disposable or something that runs out quickly.",
      },
      {
        number: 5,
        title: "Wrapped Before the Event",
        detail:
          "Please make sure your gift is wrapped in wrapping paper before the event!",
      },
      {
        number: 6,
        title: "Clearly Verifiable Price",
        detail:
          "The item's price must be clearly verifiable via a price tag attached to the box/packaging OR an official purchase receipt showing the clearly stated price. Handwritten receipts or notes without a clearly stated price are not allowed.",
      },
    ],
    prohibitedItems: [
      "Living things (plants, animals, etc.)",
      "Food and beverages",
      "Consumable products, including liquids, refills, and similar items",
      "Clothing and underwear (panties, bras, singlets, boxers, etc.)",
      "Gender-specific products, such as makeup or pomade",
      "Shopping vouchers, cash, or coupons of any kind",
    ],
    submissionNotes: [
      "Submit your wrapped gift along with the purchase receipt to the committee.",
      "Please write your name on the back of the receipt.",
      "Keep the receipt separate from the gift (do not wrap it inside the gift).",
    ],
  },
  penalties: [
    {
      amount: "IDR 50,000",
      label: "Price Out of Range",
      detail: "Gift price exceeds IDR 100,000 or is below IDR 75,000.",
      accent: "sun" as const,
    },
    {
      amount: "IDR 75,000",
      label: "Criteria Violation",
      detail:
        "Gift price meets the requirement, but fails to comply with criteria No. 2–7.",
      accent: "blush" as const,
    },
    {
      amount: "IDR 100,000",
      label: "No Gift Brought",
      detail: "Not bringing a gift to the Gift Exchange session.",
      accent: "blush" as const,
    },
  ],
  penaltyFundNote:
    "All penalty fees collected will be added to the VISKAL Employee Fund for future collective use and activities.",
  signOff: {
    closing: "See you Team!",
    sender: "Kinan",
    role: "HR Viskal",
  },
} as const;

export const NAV_ITEMS = [
  { href: "#cover", label: "Viskal End Year Party", highlight: "sky" as const },
  { href: "#details", label: "Event Details", highlight: null },
  { href: "#rundown", label: "Rundown", highlight: null },
  { href: "#gift-exchange", label: "Gift Exchange", highlight: null },
  { href: "#penalties", label: "Penalties", highlight: null },
  { href: "#rsvp", label: "RSVP", highlight: "sun" as const },
] as const;
