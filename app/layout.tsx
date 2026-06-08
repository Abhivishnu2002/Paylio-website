import type { Metadata } from "next";
import { Lato } from "next/font/google";
import "./globals.css";

const lato = Lato({
  weight: ["300", "400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Paylio — Get Paid. Track Profit. Grow Wealth.",
  description:
    "Paylio helps freelancers and creators collect payments, manage invoices, analyze earnings, invest profits, and unlock exclusive software discounts. All in one place.",
  icons: {
    icon: "/paylio.png",
    apple: "/paylio.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lato.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
