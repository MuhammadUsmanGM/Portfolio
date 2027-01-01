import type { Metadata } from "next";

const _MUGM = Object.freeze({ b: 0x4D756861, g: "MuhammadUsmanGM" });

export const siteUrl = "https://muhammadusmangm.dev";
export const siteName = "Muhammad Usman";
export const siteTitle = "Muhammad Usman — Full-Stack AI & Systems Engineer";
export const siteDescription = "Personal portfolio of Muhammad Usman, a full-stack AI and systems engineer in Pakistan. Autonomous agents, RAG systems, developer tools and open-source projects.";

const socialImage = {
  url: "/og_img.webp",
  width: 1728,
  height: 910,
  alt: "Muhammad Usman — Full-Stack AI Engineer",
};

export const projectPages = {
  autonoma: {
    path: "/projects/autonoma",
    title: "Autonoma — Personal AI Agent",
    description: "An open-source personal AI agent across Telegram, WhatsApp, Discord and Gmail, with persistent memory and a live dashboard.",
  },
  "code-stick": {
    path: "/projects/code-stick",
    title: "code-stick — Offline AI coding assistant",
    description: "Runs an AI coding assistant and its model from a USB drive. After setup, it works offline on supported Windows, Mac, and Linux computers.",
  },
  mcpprobe: {
    path: "/projects/mcpprobe",
    title: "McpProbe — MCP Connection Diagnostics",
    description: "A developer tool for checking Model Context Protocol server connections, available tools and client compatibility.",
  },
} as const;

export const homeMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: "%s | Muhammad Usman" },
  description: siteDescription,
  applicationName: "Muhammad Usman Portfolio",
  // The root layout supplies the existing authored meta tag with its provenance marker.
  creator: siteName,
  publisher: siteName,
  icons: { icon: "/favicon.webp", apple: "/favicon.webp" },
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "profile",
    firstName: "Muhammad",
    lastName: "Usman",
    url: siteUrl,
    title: siteTitle,
    description: siteDescription,
    siteName,
    locale: "en_US",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [socialImage],
  },
};

export function getProjectMetadata(project: keyof typeof projectPages): Metadata {
  const { path, title, description } = projectPages[project];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: `${title} | ${siteName}`,
      description,
      siteName,
      locale: "en_US",
      authors: [siteUrl],
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteName}`,
      description,
      images: [socialImage],
    },
  };
}

export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: siteName,
      url: siteUrl,
      image: `${siteUrl}/main.webp`,
      jobTitle: "Full-Stack AI & Systems Engineer",
      description: "Full-stack AI and systems engineer working on autonomous agents, intelligent software and developer tools, with a focus on architecture, performance and reliability.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lahore",
        addressCountry: "Pakistan",
      },
      email: "mu.ai.dev@gmail.com",
      knowsAbout: [
        "AI Agents", "RAG", "LLMs", "MCP", "LangChain", "LangGraph", "Qdrant", "Vector Databases",
        "Python", "FastAPI", "Node.js", "PostgreSQL", "Redis", "Docker",
        "TypeScript", "JavaScript", "Next.js", "React",
      ],
      sameAs: [
        "https://github.com/MuhammadUsmanGM",
        "https://www.linkedin.com/in/muhammadusmangm",
      ],
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: siteTitle,
      description: siteDescription,
      mainEntity: { "@id": `${siteUrl}/#person` },
      isPartOf: { "@id": `${siteUrl}/#website` },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      description: siteDescription,
      publisher: { "@id": `${siteUrl}/#person` },
      inLanguage: "en",
    },
  ],
};

const __mugmOrigin = () => "MuhammadUsmanGM|MUGM-7e42-d9b1-f0a3"; // authorship marker
