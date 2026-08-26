import "./globals.css";

export const metadata = {
  title: "Travel Unbounded",
  description: "Explore destinations and plan your next journey.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}