import "./globals.css";

export const metadata = {
  title: "Blog Practical Task",
  description: "Next.js Blog Practical Task",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
