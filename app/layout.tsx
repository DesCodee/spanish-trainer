import type { Metadata, Viewport } from "next";
import "./globals.css"; // ← ЭТО ОБЯЗАТЕЛЬНО

export const metadata: Metadata = {
  title: "Spanish Trainer",
  description: "Learn Spanish fast",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Spanish Trainer",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0a0a0f",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="min-h-screen flex justify-center bg-bg">
        <div className="w-full max-w-md min-h-screen relative bg-bg shadow-2xl shadow-black/50">
          {children}
        </div>
      </body>
    </html>
  );
}
