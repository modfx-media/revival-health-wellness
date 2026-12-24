export const ONDA_FAQS = [
  {
    question: "What is ONDA Pro?",
    answer:
      "ONDA Pro is a DEKA platform that uses 2.45 GHz Coolwaves microwave energy. In the United States, ONDA Pro is intended for therapeutic tissue heating and for temporary improvement in the appearance of cellulite. Your provider selects handpieces and settings based on your anatomy, clinical suitability, and applicable U.S. labeling.",
  },
  {
    question: "What are the U.S. intended uses of ONDA Pro?",
    answer:
      "U.S. labeling describes ONDA Pro for therapeutic tissue heating and temporary improvement in the appearance of cellulite. Localized fat reduction and skin laxity are not presented here as FDA-cleared indications. During a consultation with a $50 booking deposit, the medical team reviews whether ONDA Pro is appropriate for your goals.",
  },
  {
    question: "Who is a candidate for ONDA Pro in Las Vegas?",
    answer:
      "Candidacy is individual. Patients often ask about cellulite treatment in Las Vegas, non-surgical body contouring, or body contouring after weight loss. A provider reviews your health history, anatomy, and goals, then recommends a plan only when it is clinically suitable and consistent with applicable labeling.",
  },
  {
    question: "How is ONDA Pro pricing determined?",
    answer:
      "Pricing is customized to the treatment area, your anatomy, and your goals. There is no single published package that fits every patient. During your consultation, which has a $50 booking deposit, the medical team recommends a treatment series and reviews investment and package options with you.",
  },
  {
    question: "How many sessions will I need?",
    answer:
      "Most patients complete a series rather than a single visit. A common plan is 3 to 4 sessions spaced 4 to 6 weeks apart, then adjusted to your response. Your provider confirms the series during consultation.",
  },
  {
    question: "What does an ONDA Pro session feel like?",
    answer:
      "Many patients describe warmth as the handpiece moves across the treatment area. Continuous contact cooling is designed to keep the skin surface more comfortable while energy heats tissue below. Sensation varies by area, settings, and individual tolerance. Numbing is not typically required.",
  },
  {
    question: "Is there downtime after ONDA Pro?",
    answer:
      "Most patients have minimal downtime and can return to usual activities the same day. Temporary warmth or mild redness can occur in the treated area. Your provider will review aftercare and any activity guidance that applies to you.",
  },
  {
    question: "When will I see changes?",
    answer:
      "Visible change is gradual and varies from person to person. Some patients notice early differences in the weeks after treatment, with continued change over the following months. Individual results may vary. Progress can be documented with tools already offered at Revival, such as Aura 3D facial imaging or Styku body scanning when those scans fit the visit.",
  },
  {
    question: "Can ONDA Pro be combined with other treatments?",
    answer:
      "When clinically appropriate, the medical team may discuss complementary options such as Emsculpt NEO, Everesse RF, or medical weight loss. Combination plans are personalized. They are not a fixed menu, and they are reviewed during consultation.",
  },
  {
    question: "Where can I book ONDA Pro near Summerlin?",
    answer:
      "Revival Health and Wellness offers ONDA Pro consultations in Las Vegas at the Henderson / Southwest clinic, 7220 S. Cimarron Road, Suite 140, and the Summerlin / Northwest clinic, 2585 Box Canyon Drive, Suite 150. Body sculpting in Summerlin and across the Las Vegas valley starts with that consultation.",
  },
  {
    question: "Is ONDA Pro a replacement for weight loss or surgery?",
    answer:
      "No. ONDA Pro is not a weight-loss program and it is not a surgical procedure. Patients close to a stable weight sometimes explore it as part of a broader plan. Your provider will tell you if another approach is a better fit.",
  },
  {
    question: "What should I expect at the consultation?",
    answer:
      "During your consultation, which has a $50 booking deposit, the medical team reviews your goals, health history, and the areas you want to discuss. They explain U.S. intended uses, expected sensations, and whether ONDA Pro, another treatment, or a combination is appropriate. Investment and package options are reviewed at that visit.",
  },
] as const;

export const TREATMENT_AREAS = {
  front: [
    {
      id: "submental",
      label: "Submental / jawline",
      summary:
        "The area under the chin and along the jawline is assessed for contour, skin quality, and whether a smaller handpiece is clinically suitable.",
    },
    {
      id: "arms",
      label: "Arms",
      summary:
        "Upper arms are evaluated for tissue thickness, skin quality, and comfort. Handpiece choice depends on the area and applicable labeling.",
    },
    {
      id: "abdomen",
      label: "Abdomen",
      summary:
        "The abdomen is one of the most commonly discussed zones for non-surgical body contouring in Las Vegas. Your provider maps the area before any session.",
    },
    {
      id: "flanks",
      label: "Waist / flanks",
      summary:
        "The waist and flanks are reviewed for contour and cellulite appearance. Settings stay within clinical suitability and U.S. labeling.",
    },
    {
      id: "thighs",
      label: "Thighs",
      summary:
        "Front and inner thighs are assessed for cellulite appearance and tissue heating needs. A series is typical when treatment is recommended.",
    },
  ],
  back: [
    {
      id: "braline",
      label: "Bra-line",
      summary:
        "The bra-line is a smaller, more delicate zone. Providers use a handpiece and parameters matched to that anatomy when treatment is appropriate.",
    },
    {
      id: "buttocks",
      label: "Buttocks",
      summary:
        "The buttocks are often discussed for cellulite appearance. Temporary improvement is the U.S. labeled cellulite use, and results vary.",
    },
    {
      id: "posterior-thighs",
      label: "Posterior thighs",
      summary:
        "The back of the thighs is evaluated with the same individualized approach used on the front of the body.",
    },
  ],
} as const;

export type TreatmentView = keyof typeof TREATMENT_AREAS;
export type TreatmentArea =
  (typeof TREATMENT_AREAS)[TreatmentView][number];
