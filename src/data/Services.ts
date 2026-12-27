export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  steps: { title: string; description: string }[];
  duration: string;
  faqs: { question: string; answer: string }[];
};

export const services: Service[] = [
  {
    slug: "implant",
    title: "Dental implants",
    shortDescription: "A permanent, natural-looking replacement for missing teeth",
    fullDescription:
      "A dental implant is a titanium post placed in the jawbone that creates a strong foundation for a dental crown. It is the most natural and most stable way to replace a missing tooth.",
    benefits: [
      "Look and function just like a natural tooth",
      "Prevents the jawbone from shrinking",
      "No need to grind down neighboring teeth",
      "Long-lasting with proper care",
    ],
    steps: [
      { title: "Consultation and imaging", description: "Assessing the jawbone with digital imaging" },
      { title: "Implant placement", description: "Placing the titanium post into the jawbone" },
      { title: "Healing period", description: "Time for the implant to fuse with the bone" },
      { title: "Final crown placement", description: "Fitting a ceramic crown that matches your natural teeth" },
    ],
    duration: "3 to 6 months (including healing time)",
    faqs: [
      {
        question: "Is dental implant placement painful?",
        answer: "The procedure is performed under local anesthesia and is generally painless.",
      },
      {
        question: "How long do dental implants last?",
        answer: "With proper care and hygiene, an implant can last a lifetime.",
      },
    ],
  },
  {
    slug: "orthodontics",
    title: "Orthodontics",
    shortDescription: "Straighter teeth with fixed braces or invisible aligners",
    fullDescription:
      "Orthodontics corrects crooked teeth and bite irregularities, improving not only the appearance of your smile but also your chewing function and oral health.",
    benefits: [
      "A straighter, more attractive smile",
      "Improved chewing function",
      "Helps prevent gum problems later in life",
      "Choice of fixed braces or invisible aligners",
    ],
    steps: [
      { title: "Consultation and treatment plan", description: "Assessing your teeth and jaws and choosing the right appliance" },
      { title: "Appliance fitting", description: "Bonding brackets or fitting the appliance according to your treatment plan" },
      { title: "Regular adjustment visits", description: "Monthly visits to adjust the pressure and track your progress" },
      { title: "Final retainer", description: "Wearing a retainer after the main treatment is complete" },
    ],
    duration: "12 to 24 months",
    faqs: [
      {
        question: "What are invisible aligners?",
        answer: "Clear, transparent aligners that are barely visible, even from up close.",
      },
    ],
  },
  {
    slug: "root-canal",
    title: "Root canal treatment",
    shortDescription: "Painless root canal therapy with precise digital equipment",
    fullDescription:
      "Root canal treatment is needed when decay or infection has reached the nerve of the tooth. By removing the infected tissue and filling the root canal, the tooth is saved rather than extracted.",
    benefits: [
      "Keeps your natural tooth instead of extracting it",
      "Relieves pain and inflammation at the root",
      "Rotary instruments for greater precision",
      "Shorter treatment time than conventional methods",
    ],
    steps: [
      { title: "Examination and X-ray", description: "Checking the root and how far the infection has spread" },
      { title: "Anesthesia and access", description: "Opening a path to the root canals" },
      { title: "Cleaning and irrigation", description: "Removing the infected tissue and disinfecting the canal" },
      { title: "Filling and final restoration", description: "Filling the canal and rebuilding the tooth" },
    ],
    duration: "1 to 2 visits",
    faqs: [
      {
        question: "Is a root canal painful?",
        answer: "With proper local anesthesia, the treatment is virtually painless.",
      },
      {
        question: "Do I need a crown after a root canal?",
        answer: "In most cases, a crown is recommended to protect the weakened tooth.",
      },
    ],
  },
  {
    slug: "veneer",
    title: "Dental veneers",
    shortDescription: "A thin covering to perfect the shape and look of your teeth",
    fullDescription:
      "A veneer is a thin shell of composite or ceramic bonded to the front surface of a tooth to improve its color, shape and alignment without orthodontic treatment.",
    benefits: [
      "A quick upgrade to your smile",
      "Conceals chips and gaps between teeth",
      "Resistant to staining",
      "Natural-looking and long-lasting results",
    ],
    steps: [
      { title: "Smile design", description: "Assessing your facial features and choosing the right shape and shade" },
      { title: "Minimal preparation", description: "Lightly reshaping the tooth surface only if needed" },
      { title: "Digital impression", description: "Capturing precise measurements of your teeth" },
      { title: "Veneer placement", description: "Bonding the finished veneer to the tooth" },
    ],
    duration: "2 to 3 visits",
    faqs: [
      {
        question: "How long do veneers last?",
        answer: "With proper care, they typically last between 10 and 15 years.",
      },
    ],
  },
  {
    slug: "whitening",
    title: "Teeth whitening",
    shortDescription: "Professional whitening for a brighter smile in a single visit",
    fullDescription:
      "Teeth whitening lightens the natural shade of your teeth using bleaching gels, making it ideal for anyone who wants a fast, noticeable improvement to their smile.",
    benefits: [
      "Visible results in a single visit",
      "Non-invasive, with no drilling",
      "Can be repeated to maintain the result",
      "Perfect for special occasions",
    ],
    steps: [
      { title: "Examination and initial cleaning", description: "Checking your teeth and gums before treatment begins" },
      { title: "Gum protection", description: "Shielding the gums to prevent irritation" },
      { title: "Applying the whitening gel", description: "Placing the gel and activating it with a special light" },
      { title: "Reviewing the final result", description: "Comparing your shade before and after treatment" },
    ],
    duration: "One visit (about 60 minutes)",
    faqs: [
      {
        question: "Does teeth whitening damage enamel?",
        answer: "When performed by a specialist at the recommended intervals, it does not harm the enamel.",
      },
    ],
  },
  {
    slug: "composite",
    title: "Composite bonding",
    shortDescription: "Restoring and enhancing teeth with tooth-colored material",
    fullDescription:
      "Composite bonding is used for small cavities, chips or gaps between teeth: a tooth-colored material is shaped directly onto the surface of the tooth.",
    benefits: [
      "More affordable than veneers",
      "Completed in a single visit",
      "Preserves as much of the natural tooth as possible",
      "Precise color match with the neighboring teeth",
    ],
    steps: [
      { title: "Shade selection", description: "Matching the composite to your natural teeth" },
      { title: "Tooth preparation", description: "Cleaning and preparing the surface for a stronger bond" },
      { title: "Building the composite", description: "Applying the material layer by layer and shaping it to the anatomy of the tooth" },
      { title: "Final polishing", description: "Polishing the surface for a natural, glossy finish" },
    ],
    duration: "One visit",
    faqs: [
      {
        question: "How long does composite bonding last?",
        answer: "Depending on the location and the chewing forces involved, it usually lasts 5 to 8 years.",
      },
    ],
  },
  {
    slug: "anesthesia",
    title: "Dental anesthesia",
    shortDescription: "Stress-free treatment for anxious patients or complex cases",
    fullDescription:
      "For patients with severe dental anxiety, or those who need several long procedures at once, anesthesia or sedation under the supervision of an anesthesiologist is available.",
    benefits: [
      "Ideal for people with dental anxiety",
      "Allows multiple treatments in a single visit",
      "Vital signs monitored throughout by a specialist",
      "No unpleasant memories of the treatment",
    ],
    steps: [
      { title: "Medical consultation", description: "Reviewing your health history and checking suitability for anesthesia" },
      { title: "Treatment planning", description: "Coordinating all the procedures you need into one visit" },
      { title: "Monitored treatment", description: "Carrying out the treatment under the continuous supervision of an anesthesiologist" },
      { title: "Recovery and follow-up", description: "A short rest after treatment until you are fully alert" },
    ],
    duration: "Depends on the treatment, usually 1 visit",
    faqs: [
      {
        question: "Is anesthesia safe for every patient?",
        answer: "A full medical examination is carried out beforehand to confirm that it is suitable for each patient.",
      },
    ],
  },
  {
    slug: "pediatric",
    title: "Pediatric dentistry",
    shortDescription: "Gentle, friendly care designed for children",
    fullDescription:
      "Our pediatric department combines a child-friendly environment with clinicians trained to work with children, making every visit fear-free and stress-free, from the first check-up to specialized treatment.",
    benefits: [
      "An environment and approach built around children",
      "Oral hygiene education from an early age",
      "Early prevention of dental and jaw problems",
      "Parents stay with their child throughout treatment",
    ],
    steps: [
      { title: "Getting to know us", description: "A first visit with no treatment to put your child at ease" },
      { title: "First examination", description: "Checking both baby teeth and permanent teeth" },
      { title: "Preventive treatments", description: "Fluoride application or fissure sealants if needed" },
      { title: "Regular follow-ups", description: "Routine check-ups to monitor how the teeth are developing" },
    ],
    duration: "Varies depending on the treatment",
    faqs: [
      {
        question: "At what age should a child first see a pediatric dentist?",
        answer: "We recommend the first visit as soon as the first baby tooth comes through.",
      },
    ],
  },
  {
    slug: "lab",
    title: "Dental laboratory",
    shortDescription: "Precision fabrication of crowns, dentures and dental prosthetics",
    fullDescription:
      "Our in-house laboratory uses digital equipment to produce crowns, dentures and dental prosthetics to a high standard of accuracy, in close coordination with the treatment team.",
    benefits: [
      "Direct coordination between clinician and laboratory",
      "Digital scanning instead of traditional impressions",
      "Rigorous quality control before delivery",
      "Shorter turnaround times",
    ],
    steps: [
      { title: "Scan or impression", description: "Capturing precise measurements of the mouth" },
      { title: "Digital design", description: "Designing the prosthesis to fit the patient's anatomy" },
      { title: "Laboratory fabrication", description: "Manufacturing the final piece from selected materials" },
      { title: "Delivery and final fitting", description: "Checking the fit and making minor adjustments if needed" },
    ],
    duration: "3 to 7 business days",
    faqs: [
      {
        question: "How does an in-house laboratory differ from an outside one?",
        answer: "Faster coordination between the clinician and the laboratory, and less waiting time for the patient.",
      },
    ],
  },


];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
