export interface PolicySection {
  heading?: string;
  paragraphs: string[];
}

export interface PolicyDocument {
  slug: string;
  title: string;
  eyebrow: string;
  intro: string;
  updated: string;
  sections: PolicySection[];
}

const updated = 'December 2026';

export const POLICIES: PolicyDocument[] = [
  {
    slug: 'shipping-returns',
    title: 'Shipping & Returns',
    eyebrow: 'Customer care',
    intro:
      'Everything you need to know about how your BEAU order is packed, delivered and cared for after it arrives.',
    updated,
    sections: [
      {
        heading: 'Shipping within Pakistan',
        paragraphs: [
          'We deliver across Pakistan with trusted courier partners. Orders are usually packed and dispatched within 1–2 business days, and delivery typically takes 2–5 business days depending on your city.',
          'A flat delivery fee of Rs 300 applies to orders below Rs 2,000. Express shipping is complimentary on all orders of Rs 2,000 and above.',
        ],
      },
      {
        heading: 'Payment',
        paragraphs: [
          'Cash on delivery is available for every order. You pay the courier in cash when your parcel arrives — no card details are needed on the website.',
        ],
      },
      {
        heading: 'Tracking your order',
        paragraphs: [
          'Once your order is placed you will see it in your bag confirmation and on your account page on this device. You can also look up any order at any time with your order number and the email used at checkout.',
        ],
      },
      {
        heading: 'Returns & exchanges',
        paragraphs: [
          'If something is not right, you can request a return or exchange within 7 days of delivery. Products should be unused, unopened and in their original packaging, unless the item arrived damaged or incorrect.',
          'For hygiene reasons, we can only accept opened skincare products if they were damaged in transit or the wrong item was sent. Message us on WhatsApp with your order number and a photo, and our team will arrange the next step.',
        ],
      },
    ],
  },
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    eyebrow: 'Customer care',
    intro:
      'We collect only what we need to deliver your order and look after you — nothing more.',
    updated,
    sections: [
      {
        heading: 'What we collect',
        paragraphs: [
          'When you place an order we collect your name, email address, phone number and delivery address, together with the items you ordered and any note you add at checkout. We use this information to confirm, pack and deliver your order and to respond if you contact us.',
          'Your bag, wishlist and recent order history are stored in your browser on your own device so they are there when you return. They are not connected to a password-protected profile.',
        ],
      },
      {
        heading: 'How we use it',
        paragraphs: [
          'Order details are used to fulfil purchases, arrange delivery, handle returns and provide customer support. We may contact you about an order you have placed using the email or phone number you gave us.',
          'We do not sell your personal information. Delivery partners receive only the details needed to deliver your parcel, and payment for cash-on-delivery orders is handled in person on arrival.',
        ],
      },
      {
        heading: 'Cookies & local storage',
        paragraphs: [
          'We use your browser’s local storage to remember your bag, wishlist and orders placed from this device. You can clear this at any time from your browser settings.',
        ],
      },
      {
        heading: 'Your choices',
        paragraphs: [
          'You can ask us to access, correct or delete the personal information linked to an order by messaging us on WhatsApp. We may need to keep basic order records where required for accounting or legal reasons.',
        ],
      },
    ],
  },
  {
    slug: 'terms',
    title: 'Terms & Conditions',
    eyebrow: 'Customer care',
    intro: 'The simple ground rules for shopping with BEAU Natural Care online.',
    updated,
    sections: [
      {
        heading: 'Orders',
        paragraphs: [
          'All orders placed on this website are subject to availability and confirmation by our team. We will contact you if an item is unavailable or if we need to confirm any detail of your delivery.',
          'Prices are shown in Pakistani Rupees (PKR) and include applicable taxes. Delivery charges are shown at checkout before you place your order.',
        ],
      },
      {
        heading: 'Payment',
        paragraphs: [
          'Orders are currently paid by cash on delivery. Please have the order total ready for the courier when your parcel arrives.',
        ],
      },
      {
        heading: 'Products & content',
        paragraphs: [
          'We describe our products as accurately as possible. Skincare results vary from person to person, and product imagery is for illustration. If you have sensitive skin or a medical condition, please speak to a healthcare professional before trying a new product.',
          'All brand names, text, photography and design on this website belong to BEAU Natural Care and may not be copied or reused without permission.',
        ],
      },
      {
        heading: 'Returns & support',
        paragraphs: [
          'Returns and exchanges are covered by our Shipping & Returns policy. For any question about an order or these terms, reach us on WhatsApp at +92 333 8889944.',
        ],
      },
    ],
  },
];

export function getPolicy(slug: string): PolicyDocument | undefined {
  return POLICIES.find((policy) => policy.slug === slug);
}
