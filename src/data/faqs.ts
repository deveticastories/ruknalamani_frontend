export type Faq = {
  question: string;
  answer: string;
  /** Turns the matching words of the answer into a link. */
  link?: { text: string; href: string };
};

export const faqColumns: { faqs: Faq[]; className: string }[] = [
  {
    className: "lg:gap-[22px]",
    faqs: [
      {
        question: "How can I request a quotation?",
        answer:
          "You can submit an enquiry through our contact form with your product requirements, and our team will assist you with the quotation process.",
      },
      {
        question: "Do you accept bulk or wholesale enquiries?",
        answer:
          "Yes, you can contact our team with your bulk requirements to discuss product availability and pricing.",
      },
      {
        question: "Where is Al Amani Trading located?",
        answer:
          "You can find our business location and directions in the map section on our Contact page.",
        link: { text: "map section on our Contact page", href: "/contact#map" },
      },
      {
        question:
          "Can I discuss a specific business requirement with your team?",
        answer:
          "Absolutely. Share your requirements through the contact form, and our team can direct your enquiry to the appropriate person.",
      },
    ],
  },
  {
    className: "lg:gap-[29px]",
    faqs: [
      {
        question: "How can I enquire about your products?",
        answer:
          "Contact us through the enquiry form, email, or phone to get more information about our available products.",
      },
      {
        question: "How long does it take to receive a response?",
        answer:
          "Our team will review your enquiry and get back to you as soon as possible.",
      },
      {
        question: "Can I enquire about product availability?",
        answer:
          "Yes, submit your product details through the contact form, and our team can help confirm availability.",
      },
      {
        question: "How can I contact your sales team directly?",
        answer:
          "You can reach our team using the contact details listed on this page or submit an enquiry through the online form.",
      },
    ],
  },
];
