export const metadata = {
  title: "Bhojpuri Video Prompt ? Hulk ? Monkey",
  description: "Generate a clean, cinematic 30s Bhojpuri prompt featuring Hulk and a mischievous monkey in rural Bihar.",
  openGraph: {
    title: "Bhojpuri Video Prompt ? Hulk ? Monkey",
    description: "Clean, cinematic 30s Bhojpuri prompt ready to copy.",
    url: "https://agentic-9908bccf.vercel.app",
    siteName: "Bhojpuri Prompt Builder",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhojpuri Video Prompt ? Hulk ? Monkey",
    description: "Clean, cinematic 30s Bhojpuri prompt ready to copy.",
  },
};

import "./globals.css";
import React from "react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
