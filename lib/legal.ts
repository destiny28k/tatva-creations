import { CONTACT, STUDIO_FULL_NAME } from "./content";

// Privacy policy and terms of use. Plain-language drafts written for an Indian creative studio
// (Information Technology Act, 2000 and Digital Personal Data Protection Act, 2023). Have them reviewed before relying on them.

export type LegalSection = { id: string; title: string; body: string[]; list?: string[] };
export type LegalDoc = { title: string; intro: string; updated: string; sections: LegalSection[] };

export const LEGAL_UPDATED = "7 December 2026";

export const PRIVACY: LegalDoc = {
  title: "Privacy policy",
  updated: LEGAL_UPDATED,
  intro: `This policy explains what personal information ${STUDIO_FULL_NAME} collects through this website, why we collect it, and the choices you have. We keep it short and collect as little as we can.`,
  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      body: [
        `${STUDIO_FULL_NAME} ("Tatva", "we", "us") is a creative studio based in ${CONTACT.location}, India, offering concept development, packaging, print, paper engineering and digital services. We are responsible for the personal information described in this policy.`,
      ],
    },
    {
      id: "what-we-collect",
      title: "What we collect",
      body: ["We only collect information you choose to give us, plus basic technical information that every website receives."],
      list: [
        "Project enquiries: when you send a brief, we receive your name, your phone number or email, and the project details you enter, such as the service, industry, quantity and timeline.",
        "Messages: if you contact us by email, phone, WhatsApp, Instagram or LinkedIn, we receive whatever you share in that conversation.",
        "Technical information: like any website, our hosting provider receives your IP address, browser type and the pages you request, to deliver the site and keep it secure.",
        "Usage statistics: we may use privacy-respecting analytics, such as Google Analytics, to understand which pages are visited. This data is aggregated and is not used to identify you.",
      ],
    },
    {
      id: "how-we-use",
      title: "How we use it",
      body: ["We use your information only to:"],
      list: [
        "reply to your enquiry and prepare quotes, samples and proposals;",
        "deliver and support the work you have asked us to do;",
        "keep the website working, secure and free of abuse;",
        "understand, in aggregate, how the website is used so we can improve it.",
      ],
    },
    {
      id: "what-we-dont-do",
      title: "What we don't do",
      body: [
        "We do not sell, rent or trade your personal information. We do not send marketing messages unless you have asked for them, and we do not use your information for automated decisions about you.",
      ],
    },
    {
      id: "sharing",
      title: "Who we share it with",
      body: [
        "We share information only with service providers who help us run this website and our studio, such as our hosting provider, email provider and analytics provider, and only as much as they need to provide their service. We may also share information if the law requires it.",
        "Some of these providers may store data outside India. Where that happens, we rely on their standard contractual and security commitments.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies and third-party content",
      body: [
        "This website does not use advertising cookies. If analytics are enabled, they may set cookies to count visits. Our fonts are served by Google Fonts, which means your browser connects to Google's servers when you load a page.",
        "Links to Instagram, LinkedIn and WhatsApp take you to those services, which have their own privacy policies.",
      ],
    },
    {
      id: "retention",
      title: "How long we keep it",
      body: [
        "We keep enquiry details for as long as needed to respond and to carry out any work that follows, and for as long as the law requires us to keep business records. After that we delete or anonymise them.",
      ],
    },
    {
      id: "your-rights",
      title: "Your rights",
      body: [
        "You can ask us to tell you what personal information we hold about you, to correct it, or to delete it. You can also withdraw any consent you have given. To do any of this, write to us at the address below and we will respond within a reasonable time.",
      ],
    },
    {
      id: "security",
      title: "Security",
      body: [
        "We use reasonable technical and organisational measures to protect your information, including encrypted connections (HTTPS). No method of transmission over the internet is completely secure, but we work to keep your information safe.",
      ],
    },
    {
      id: "children",
      title: "Children",
      body: ["This website is meant for businesses. We do not knowingly collect personal information from children."],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: ["If we change this policy, we will update the date at the top of this page. Significant changes will be highlighted on the website."],
    },
    {
      id: "contact",
      title: "Contact and grievances",
      body: [
        `For any privacy question, request or complaint, contact ${STUDIO_FULL_NAME} at ${CONTACT.email} or ${CONTACT.phone}, ${CONTACT.location}, India.`,
      ],
    },
  ],
};

export const TERMS: LegalDoc = {
  title: "Terms of use",
  updated: LEGAL_UPDATED,
  intro: `These terms apply to your use of this website, run by ${STUDIO_FULL_NAME}. By using the website, you agree to them.`,
  sections: [
    {
      id: "about-the-site",
      title: "About this website",
      body: [
        "This website presents Tatva's work and services and lets you contact us. Information on it is for general purposes and may change without notice.",
      ],
    },
    {
      id: "our-work",
      title: "Our work and copyright",
      body: [
        `All designs, photographs, illustrations, text and code on this website belong to ${STUDIO_FULL_NAME} or to the clients and licensors who allowed us to show them. They are protected by copyright and other intellectual property laws.`,
        "You may view the website for your own reference. You may not copy, download, reproduce, modify, publish or use any design or image from it, including to train software or create similar work, without our written permission.",
        "Client names, brands and products shown in our portfolio belong to their respective owners and are shown only as examples of our work.",
      ],
    },
    {
      id: "enquiries",
      title: "Enquiries and quotes",
      body: [
        "Sending a brief or message does not create a contract. Any project, price, sample or timeline is confirmed only in a written quotation or agreement between you and Tatva, and that document's terms apply to the work.",
      ],
    },
    {
      id: "acceptable-use",
      title: "Acceptable use",
      body: ["When using this website, you agree not to:"],
      list: [
        "send false, misleading or unlawful information through our forms;",
        "try to disrupt, overload, scan or gain unauthorised access to the website or its systems;",
        "scrape or copy content from the website by automated means.",
      ],
    },
    {
      id: "links",
      title: "Links to other websites",
      body: ["The website links to services such as Instagram, LinkedIn and WhatsApp. We are not responsible for their content or practices."],
    },
    {
      id: "liability",
      title: "Our responsibility",
      body: [
        "We work to keep the website accurate and available, but we provide it as it is, without guarantees. To the extent the law allows, Tatva is not liable for any loss arising from use of the website or reliance on its content.",
      ],
    },
    {
      id: "changes",
      title: "Changes to these terms",
      body: ["We may update these terms from time to time. The date at the top of this page shows when they last changed."],
    },
    {
      id: "law",
      title: "Governing law",
      body: [`These terms are governed by the laws of India. Any dispute will be handled by the courts in ${CONTACT.location}.`],
    },
    {
      id: "contact",
      title: "Contact",
      body: [`Questions about these terms can be sent to ${CONTACT.email} or ${CONTACT.phone}.`],
    },
  ],
};
