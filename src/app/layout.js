// src/app/layout.js
import "./globals.css";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export const metadata = {
  title: "Ekta Kumari | Mechanical Engineer Portfolio",
  description:
    "Portfolio of Ekta Kumari — Mechanical Engineer | CAD | FEA | Product Design | DRDO Trainee",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">

      <body className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <Navbar />
        {children}
        <Footer />  
      </body>
    </html>
  );
}
