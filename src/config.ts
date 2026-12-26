// Site-wide settings. Edit these first.
export const SITE = {
  name: "AI Engineering with Murari",
  shortName: "AI Engineering with Murari",
  tagline: "System design and AI engineering, explained",
  url: "https://aiwithmurari.com",
  description:
    "Free system design and AI engineering explainers for students, and a weekly newsletter on AI engineering for .NET developers.",
  author: "Murari",
};

export const LINKS = {
  // Replace with your real channel and profile links.
  youtube: "https://www.youtube.com/@aiengineeringwithmurari",
  instagram: "https://www.instagram.com/aiengineeringwithmurari",
  linkedin: "https://www.linkedin.com/in/murari-bhadragiri-32175732/",
  github: "https://github.com/[YOUR_USERNAME]",
};

export const CONTACT = {
  // Email for student groups and colleges to reach you. Leave empty to show LinkedIn only.
  email: "aiwithmurari@gmail.com",
};

export const NEWSLETTER = {
  // Paste the form "action" URL from your newsletter provider
  // (Beehiiv, Kit/ConvertKit, Buttondown, Substack embed...).
  // While this is empty, the signup form shows "opening soon" instead of a broken form.
  formAction: "https://app.kit.com/forms/10366759/subscriptions",
  // Name of the email field your provider expects ("email" for most).
  emailField: "email_address",
  // Who the subscriber is, sent with the form so your provider can tag them.
  // Set this to the custom field name your provider expects (see README).
  audienceField: "fields[audience]",
  audienceValues: { student: "student", professional: "professional" },
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/ai-engineering", label: "AI concepts" },
  { href: "/series", label: "Series" },
  { href: "/roadmaps", label: "Roadmaps" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
];
