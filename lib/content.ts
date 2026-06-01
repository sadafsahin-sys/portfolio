// ---------------------------------------------------------------------------
// Edit everything about your portfolio from this one file.
//   - name / title / tagline  -> Hero + page metadata
//   - profilePicture           -> path in /public or an external URL
//   - about / skills / services / projects / contact
// ---------------------------------------------------------------------------

export const content = {
  // TODO: replace with your preferred display name.
  name: "Md. Sahin Alam",
  title: "AI Automation Specialist · Python Developer · Workflow Architect",
  tagline:
    "I build bug-free, scalable automation workflows that save businesses 10+ hours per week.",

  // Put an image in /public (e.g. /public/profile.jpg) and set "/profile.jpg",
  // or paste an external image URL. Leave as "" to show initials instead.
  profilePicture: "",

  about: [
    "I'm an AI automation specialist and Python developer who turns repetitive, manual processes into reliable automated workflows.",
    "From AI chatbots and voice agents to CRM integrations and custom APIs, I design systems that are documented, tested, and ready to scale.",
  ],

  // Resume / CV link shown in the hero. Leave "" to hide the button.
  resumeUrl: "",

  skills: [
    { category: "Automation", items: ["n8n", "Zapier", "Make"] },
    { category: "Programming", items: ["Python", "Pandas", "Scikit-Learn"] },
    { category: "AI / LLM", items: ["OpenAI API", "LangChain"] },
    {
      category: "Databases & Tools",
      items: ["Airtable", "Notion", "HubSpot", "Google Sheets"],
    },
  ],

  services: [
    {
      title: "Business Process Automation",
      description:
        "Map manual workflows and replace them with reliable n8n / Zapier / Make automations.",
      icon: "workflow",
    },
    {
      title: "AI Chatbot & Voice Agents",
      description:
        "Conversational assistants powered by OpenAI and LangChain, wired into your tools.",
      icon: "bot",
    },
    {
      title: "Lead Capture & CRM Integration",
      description:
        "Connect forms, CRMs and spreadsheets so leads flow in automatically — no copy-paste.",
      icon: "funnel",
    },
    {
      title: "Custom API Development",
      description:
        "Python APIs and integrations that glue your stack together exactly the way you need.",
      icon: "code",
    },
  ],

  projects: [
    {
      name: "IPL Win Predictor",
      description:
        "End-to-end machine learning project that predicts IPL match outcomes using Python, Pandas for data manipulation, and Scikit-Learn.",
      tags: ["Python", "Pandas", "Scikit-Learn", "Machine Learning"],
      url: "https://github.com/sadafsahin-sys/ipl-win-predictor",
    },
    {
      name: "Zkteco Integration",
      description:
        "Integration utility for ZKTeco devices, handling device communication and data sync in JavaScript.",
      tags: ["JavaScript", "Integration", "Devices"],
      url: "https://github.com/sadafsahin-sys/Zkteco",
    },
  ],

  highlights: [
    "Every workflow is AI-verified before delivery.",
    "Clean documentation + video walkthrough included.",
    "Post-delivery support guaranteed.",
  ],

  contact: {
    email: "sadafsahin@gmail.com",
    fiverr: "https://www.fiverr.com/sadaf_sahin",
    github: "https://github.com/sadafsahin-sys",
  },
};

export type Content = typeof content;
