import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Final Exam Knowledge Map",
  description: "Break your final exam into topic clusters and track structured review progress.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <nav className="border-b bg-white px-6 py-3 flex gap-6 text-sm font-medium">
          <a href="/" className="hover:text-blue-600">Dashboard</a>
          <a href="/map" className="hover:text-blue-600">Course Map</a>
          <a href="/session" className="hover:text-blue-600">Session</a>
          <a href="/review" className="hover:text-blue-600">Review Queue</a>
        </nav>
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
