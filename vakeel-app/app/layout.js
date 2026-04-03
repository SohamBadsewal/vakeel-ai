import "./globals.css";

export const metadata = {
  title: "VAKEEL.AI — AI Legal Intelligence Platform",
  description: "An AI-powered legal platform that demystifies law for citizens and accelerates case work for advocates. Access legal intelligence, draft notices, research case law, and understand your rights.",
  keywords: "legal AI, Indian law, case law search, legal notice, legal intelligence",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
