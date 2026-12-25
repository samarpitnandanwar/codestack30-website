import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
export const metadata: Metadata = {
  title: "CodeStack 30 — One stack. 30 seconds. Every day.",
  description: "Unique downloadable projects and daily 30-second programming videos for engineering students and IT professionals.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><body className="min-h-screen antialiased">
      <Navbar /><main>{children}</main><Footer />
    </body></html>
  );
}
