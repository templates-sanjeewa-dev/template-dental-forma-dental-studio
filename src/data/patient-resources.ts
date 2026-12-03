// Illustrative patient information for a fictional practice.
export const firstVisitSteps = [
  { number: "01", title: "Before you arrive", description: "Ask the practice what to bring, including insurance details if applicable, and discuss any accessibility or comfort needs." },
  { number: "02", title: "A conversation about you", description: "A first visit is an opportunity to discuss your priorities, dental history and concerns with your clinician." },
  { number: "03", title: "Understand your options", description: "After an appropriate assessment, your clinician can explain findings, possible next steps and estimated costs." },
] as const;

export const financingTopics = [
  { title: "Dental insurance", description: "Ask the practice whether it participates in your plan and how benefits can be verified. Coverage depends on your individual policy." },
  { title: "Self-pay options", description: "Request a written estimate and ask about accepted payment methods before agreeing to treatment." },
  { title: "Payment arrangements", description: "Ask whether payment plans or financing are available, and review all terms, fees and eligibility before committing." },
] as const;

export const journalArticles = [
  {
    slug: "first-dental-visit",
    category: "PATIENT GUIDE",
    title: "Making the most of your first dental visit.",
    excerpt: "A little preparation can make your first conversation feel more comfortable.",
    paragraphs: [
      "Write down the questions you would like to ask, including any concerns about comfort or previous experiences. Ask the practice ahead of time what information you should bring.",
      "At the visit, take time to discuss your priorities and ask the clinician to explain any recommendations. You can ask for clarification or a written summary before making decisions."
    ],
  },
  {
    slug: "cosmetic-consultation",
    category: "SMILE CONVERSATIONS",
    title: "Questions to ask at a cosmetic consultation.",
    excerpt: "Start with your goals, rather than a particular procedure.",
    paragraphs: [
      "Think about what you would like to change and what you would prefer to keep. Bring questions about possible options, limitations, maintenance and expected costs.",
      "A dental assessment is needed to understand which treatments, if any, are suitable. Ask about alternatives, risks and the time involved before deciding."
    ],
  },
  {
    slug: "understanding-dental-costs",
    category: "PRACTICAL CARE",
    title: "Understanding the cost of your dental care.",
    excerpt: "Clear information helps you make an informed decision.",
    paragraphs: [
      "Ask for a written estimate that describes the proposed care and what is included. If you have insurance, check the details of your policy with your insurer and the practice.",
      "If payment arrangements are offered, review the total cost, interest and other terms. Ask how changes to the treatment plan may affect the estimate."
    ],
  },
] as const;

export const patientFaqs = [
  ["What should I bring to a first appointment?", "Ask your chosen practice what documents and information it needs, including insurance details if relevant. Bring any questions you want to discuss. Do not enter medical information into this demonstration website."],
  ["What if I feel nervous about visiting the dentist?", "Let your dental team know about your concerns before the visit. Ask what comfort options are available and how you can communicate during treatment."],
  ["Can I discuss cosmetic treatment at a routine visit?", "You can ask your dentist about cosmetic concerns at a visit. An appropriate assessment helps the clinician explain suitable options and their limitations."],
  ["Will my insurance cover treatment?", "Benefits depend on your insurance policy and the proposed treatment. Confirm eligibility, coverage and estimated out-of-pocket costs with your insurer and practice."],
  ["How do I know what a treatment will cost?", "Request an estimate and discuss what is included, possible changes to the plan, payment methods and insurance benefits before agreeing to care."],
  ["Can I book an actual appointment here?", "No. Forma Dental Studio is a fictional website concept. This page does not provide dental services, accept appointments or collect patient details."],
] as const;
