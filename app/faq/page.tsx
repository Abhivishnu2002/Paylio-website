"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// FAQ List from Screenshot 3
const FAQ_LIST = [
  {
    id: 1,
    category: "Onboarding and Account",
    question: "What is Paylio?",
    answer: "Paylio is a financial management app designed specifically for freelancers and content creators in India. It helps you create professional invoices, track expenses, manage your wallet and withdrawals, browse Fixed Deposit plans, and — for creators — build media kits and plan content, all from a single platform."
  },
  {
    id: 2,
    category: "Onboarding and Account",
    question: "How do I sign up for Paylio?",
    answer: "Download the Paylio app and tap 'Sign Up'. The process has two steps: first, enter your full name (as it appears on your PAN card), date of birth, and mobile number — your number will be verified via OTP. Then select your user type (Freelancer or Creator) and optionally add your GSTIN. That's it."
  },
  {
    id: 3,
    category: "Onboarding and Account",
    question: "I'm getting an error saying my mobile number is already registered. What should I do?",
    answer: "An account already exists with that mobile number. Tap 'Login' instead of 'Sign Up' and authenticate via OTP. Paylio uses OTP-based authentication — there is no password to reset."
  },
  {
    id: 4,
    category: "Onboarding and Account",
    question: "Can I change my user type (Freelancer or Creator) after signing up?",
    answer: "User type is set during registration. To change it, contact our support team through the Help and Support section in the App. Our team will assist you."
  },
  {
    id: 5,
    category: "Onboarding and Account",
    question: "Why does my name need to match my PAN card exactly?",
    answer: "Your registered name is cross-verified against your PAN card during KYC. A name mismatch will cause verification to fail, preventing access to wallet, payment, and withdrawal features."
  },
  {
    id: 6,
    category: "KYC and Identity Verification",
    question: "What is KYC and why is it required?",
    answer: "KYC (Know Your Customer) is a mandatory regulatory requirement under Indian financial laws. Completing KYC with your PAN card allows us to verify your identity and enables wallet features, payment collection, and fund withdrawals."
  },
  {
    id: 7,
    category: "KYC and Identity Verification",
    question: "How do I complete KYC verification?",
    answer: "Go to the 'More' section in the App and tap 'KYC'. Upload a clear photo of the front side of your PAN card and enter your 10-character PAN number, then tap 'Verify'. You will be notified once verification is processed."
  },
  {
    id: 8,
    category: "KYC and Identity Verification",
    question: "How long does KYC verification take?",
    answer: "KYC is typically processed within minutes. In some cases it may take up to 48 hours. You will see your verification status on-screen and receive a notification when it is complete."
  },
  {
    id: 9,
    category: "KYC and Identity Verification",
    question: "My KYC verification failed. What should I do?",
    answer: "Check that: (a) your PAN card photo is clear and shows the full front side without obstructions, (b) the PAN number you entered is correct and matches the card, and (c) the name on your PAN card exactly matches your registered name. If the issue persists, raise a complaint through Help and Support."
  },
  {
    id: 10,
    category: "Invoicing",
    question: "How do I create an invoice?",
    answer: "Tap 'Invoice' on your dashboard, then 'Create Invoice'. Add your client's details, list your services with descriptions and amounts, set your payment terms and conditions, and send the invoice. You can also specify the payment collection method."
  },
  {
    id: 11,
    category: "Invoicing",
    question: "Can I customise the terms and conditions on my invoice?",
    answer: "Yes. During invoice creation you will reach a 'Terms and Conditions' screen where you can add, edit, or remove conditions. The default term is 'refund will not be provided', but you can change it to anything that suits your agreement with the client."
  },
  {
    id: 12,
    category: "Invoicing",
    question: "How do I get paid for my invoices?",
    answer: "Once your client pays against the invoice, the amount is credited to your Paylio Wallet. You can then withdraw it to your linked bank account. Make sure your KYC is complete and a bank account is linked before requesting payment."
  },
  {
    id: 13,
    category: "Invoicing",
    question: "Is Paylio responsible for collecting payment from my client?",
    answer: "No. Paylio provides the invoicing tool, but the payment obligation is between you and your client. Paylio does not guarantee payment collection and is not a party to your client agreement."
  },
  {
    id: 14,
    category: "Wallet and Payments",
    question: "How does the Paylio Wallet work?",
    answer: "Your Paylio Wallet holds earnings from invoice payments and other authorised income. You can view your balance, see all transactions (income and withdrawals), and withdraw funds to your primary linked bank account."
  },
  {
    id: 15,
    category: "Wallet and Payments",
    question: "How do I withdraw money from my wallet?",
    answer: "Open the Wallet screen, tap 'Withdraw', and the funds will be transferred to your primary linked bank account. KYC verification must be complete before withdrawals are enabled."
  },
  {
    id: 16,
    category: "Wallet and Payments",
    question: "Why can't I withdraw my funds?",
    answer: "Withdrawals require both completed KYC and at least one linked bank account with a primary account set. If both conditions are met and you still cannot withdraw, please raise a complaint through Help and Support."
  },
  {
    id: 17,
    category: "Wallet and Payments",
    question: "Is Paylio a bank?",
    answer: "No. Paylio is not a bank and does not hold a banking licence. Wallet balances are maintained through our partnered banking infrastructure in compliance with applicable RBI guidelines."
  },
  {
    id: 18,
    category: "Bank Account Management",
    question: "How do I add a bank account?",
    answer: "Go to the 'More' section, tap 'Bank Account', then tap 'Add new bank'. Enter your bank account number, IFSC code, and bank name. You can add multiple accounts."
  },
  {
    id: 19,
    category: "Bank Account Management",
    question: "Can I have multiple bank accounts linked?",
    answer: "Yes. You can link multiple bank accounts. Swipe through your accounts on the Bank Account screen. Ensure one account is set as 'Primary' — this is the account used for all wallet withdrawals."
  },
  {
    id: 20,
    category: "Fixed Deposits",
    question: "How do Fixed Deposits work on Paylio?",
    answer: "Paylio lets you browse Fixed Deposit plans from various banking partners, use an FD calculator to estimate your returns based on principal, tenure, and interest rate, and manage your FD portfolio — all within the App."
  },
  {
    id: 21,
    category: "Fixed Deposits",
    question: "Are Fixed Deposits safe on Paylio?",
    answer: "FD products are offered by our partnered banks and are subject to those banks' terms, conditions, and protections (including DICGC insurance where applicable). Paylio facilitates the process but is not the deposit-holding institution. Review the respective bank's terms before investing."
  },
  {
    id: 22,
    category: "Fixed Deposits",
    question: "Are FD interest rates guaranteed?",
    answer: "No. FD rates, tenures, and terms displayed in the App are indicative and subject to change by the respective bank without prior notice. Always confirm current rates with the bank before committing."
  },
  {
    id: 23,
    category: "Creator Tools",
    question: "What is the Media Kit feature?",
    answer: "The Media Kit is a tool for Creator accounts to build a professional profile showcasing your social media statistics, audience demographics, and collaboration details. You can compile this information and share it with brands and potential clients directly from the App."
  },
  {
    id: 24,
    category: "Creator Tools",
    question: "What is the Content Planner?",
    answer: "The Content Planner helps you schedule, organise, and track your content across platforms. Plan your posts, set reminders, and maintain a consistent content calendar — all within Paylio. Paylio does not publish content on your behalf."
  },
  {
    id: 25,
    category: "Support and Legal",
    question: "How do I raise a complaint?",
    answer: "Go to the 'More' section, tap 'Help and Support', scroll to 'Need Support', and tap 'Complaint'. Describe your issue and submit the form. Our team will review and respond within 48 business hours."
  },
  {
    id: 26,
    category: "Support and Legal",
    question: "How do I contact Paylio support?",
    answer: "Use the Help and Support section in the App or raise a complaint using the built-in complaint form. You can also email us at support@paylioapp.in. We aim to respond within 48 business hours."
  },
  {
    id: 27,
    category: "Support and Legal",
    question: "Where can I find the Privacy Policy and Terms and Conditions?",
    answer: "Both documents are accessible from the 'More' section in the App. Tap 'Privacy Policy' or 'Terms and Conditions' to view the full text."
  },
  {
    id: 28,
    category: "Support and Legal",
    question: "How do I delete my account?",
    answer: "Contact our support team through the Help and Support section in the App to request account deletion. Please note that certain financial and KYC records must be retained as required by Indian law even after account deletion.\nThis FAQ is accurate as of App Version 1.0.0+1 (June 2026) and will be updated with each material product release."
  }
];

const CATEGORIES = [
  "All",
  "Onboarding and Account",
  "KYC and Identity Verification",
  "Invoicing",
  "Wallet and Payments",
  "Bank Account Management",
  "Fixed Deposits",
  "Creator Tools",
  "Support and Legal"
];

export default function FAQPage() {
  const [openFAQs, setOpenFAQs] = useState<Record<number, boolean>>({
    1: true, // First FAQ open by default
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const toggleFAQ = (id: number) => {
    setOpenFAQs((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const expandAll = () => {
    const allOpen = FAQ_LIST.reduce((acc, faq) => {
      acc[faq.id] = true;
      return acc;
    }, {} as Record<number, boolean>);
    setOpenFAQs(allOpen);
  };

  const collapseAll = () => {
    setOpenFAQs({});
  };

  const filteredFAQs = FAQ_LIST.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory =
      activeCategory === "All" || faq.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/50">
      <Navbar />

      {/* Header section with brand-navy gradient & animated glows */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-[#1B2559]">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-blue-500/10 blur-[80px] pointer-events-none translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full bg-cyan-500/10 blur-[80px] pointer-events-none -translate-x-1/3 translate-y-1/3" />
        
        {/* Grid lines background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:30px_30px] opacity-20 pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <span className="text-xs lg:text-sm font-bold uppercase tracking-[0.2em] text-[#FFB800] mb-3 inline-block">
            Support Center
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
            Help & Support
          </h1>
          <p className="text-slate-300 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Find answers to commonly asked questions about account creation, KYC verification, refunds, and security.
          </p>
        </div>
      </section>

      {/* Main content area */}
      <main className="flex-grow max-w-4xl w-full mx-auto px-6 py-12 md:py-16">
        {/* Controls: Search and Expand/Collapse buttons */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          {/* Search bar */}
          <div className="relative flex-grow max-w-md">
            <input
              type="text"
              placeholder="Search frequently asked questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 focus:border-blue-500 outline-none rounded-xl px-4 py-2.5 pl-10 text-sm font-medium transition-all text-[#1B2559] shadow-xs"
            />
            <svg
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#1B2559] text-xs font-bold"
              >
                Clear
              </button>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3 self-end sm:self-auto">
            <button
              onClick={expandAll}
              className="text-xs font-bold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100/70 px-3 py-2 rounded-lg transition-colors"
            >
              Expand All
            </button>
            <button
              onClick={collapseAll}
              className="text-xs font-bold text-slate-500 hover:text-slate-700 bg-slate-100 hover:bg-slate-200/70 px-3 py-2 rounded-lg transition-colors"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-slate-200 pb-5">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all cursor-pointer ${
                activeCategory === category
                  ? "bg-[#1B2559] text-white shadow-xs"
                  : "bg-white text-slate-500 hover:text-[#1B2559] border border-slate-200/70"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* FAQ list */}
        <div className="space-y-4">
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((faq) => {
              const isOpen = !!openFAQs[faq.id];
              return (
                <div
                  key={faq.id}
                  className="bg-white border border-slate-100 rounded-2xl shadow-xs hover:shadow-md/50 transition-all duration-300 overflow-hidden"
                >
                  <button
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full flex items-center justify-between text-left p-5 md:p-6 font-bold text-[#1B2559] hover:text-blue-600 transition-colors focus:outline-none select-none cursor-pointer"
                  >
                    <span className="text-base md:text-[17px] tracking-tight">
                      {faq.question}
                    </span>
                    <span className="flex items-center gap-3 ml-4">
                      <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-slate-100 text-slate-500">
                        {faq.category}
                      </span>
                      <svg
                        className={`w-4 h-4 text-slate-400 transform transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2.5"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 border-t border-slate-50"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="p-5 md:p-6 text-[14px] md:text-[15px] leading-[1.8] text-slate-600 font-medium whitespace-pre-line">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 bg-white border border-slate-150 rounded-2xl">
              <svg
                className="w-12 h-12 text-slate-300 mx-auto mb-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h3 className="text-base font-bold text-[#1B2559] mb-1">
                No matching questions found
              </h3>
              <p className="text-xs text-slate-500">
                Try searching for other terms like &quot;refund&quot;, &quot;OTP&quot; or &quot;PAN&quot;.
              </p>
            </div>
          )}
        </div>

        {/* Still have questions section */}
        <div className="mt-12 bg-blue-50/50 border border-blue-100 rounded-2xl p-6 text-center">
          <p className="text-sm font-semibold text-[#1B2559]">
            Still have questions or need support?
          </p>
          <p className="text-xs text-slate-500 mt-1 mb-4">
            We are here to help you coordinate your financial workspace.
          </p>
          <a
            href="mailto:support@paylioapp.in"
            className="inline-flex items-center gap-2 bg-[#1B2559] hover:bg-[#11183c] text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            Contact: support@paylioapp.in
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
