"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Terms and Conditions Sections from Screenshot 2
const TERMS_SECTIONS = [
  {
    "id": 1,
    "title": "1. Acceptance of Terms",
    "content": "By downloading, installing, or using the Paylio mobile application (\"App\"), you agree to be bound by these Terms and Conditions (\"Terms\"). If you do not agree, you must not use the App. These Terms constitute a legally binding agreement between you (\"User\") and Ignivox Tech Private Limited (\"Paylio\", \"Company\", \"we\", \"our\", or \"us\"), registered at Plumeria, 17 CPR Layout Road, Haralur Main Road, HSR Layout, Bengaluru, Karnataka 560102, India."
  },
  {
    "id": 2,
    "title": "2. Eligibility",
    "content": "To use Paylio, you must:\n\t•\tBe at least 18 years of age\n\t•\tPossess a valid Indian mobile phone number\n\t•\tHold a valid Permanent Account Number (PAN) issued by the Income Tax Department of India\n\t•\tBe a resident of India or an Indian national with applicable tax obligations in India\n\nBy registering, you represent that all information you provide — including your full name (which must match your PAN card), date of birth, and mobile number — is accurate, complete, and truthful. Providing false information is grounds for immediate account termination and may constitute an offence under applicable Indian law."
  },
  {
    "id": 3,
    "title": "3. Account Registration and Security",
    "content": "•\tYou must register by providing your full name (as it appears on your PAN card), date of birth, and mobile number. Your mobile number will be verified via a one-time password (OTP) at each login.\n\t•\tDuring registration, you must select your user type as either \"Freelancer\" or \"Creator\". This selection determines the features and interface available to you. To change your user type after registration, contact our support team.\n\t•\tYou may optionally provide your GST Identification Number (GSTIN) during registration. If provided, your GSTIN will be used for invoice generation.\n\t•\tYou are solely responsible for maintaining the confidentiality of your OTPs and authentication tokens. You must not share OTPs or account access with any third party.\n\t•\tYou agree to notify us immediately of any unauthorised access to your account through the Help and Support section in the App.\n\t•\tPaylio uses OTP-based authentication. There are no passwords to manage; each login session is authenticated via OTP sent to your registered mobile number."
  },
  {
    "id": 4,
    "title": "4. KYC Verification",
    "content": "•\tTo access wallet, payment, and withdrawal features, you must complete Know Your Customer (KYC) verification by submitting your 10-character PAN card number and a clear photograph of the front side of your PAN card.\n\t•\tThe name on your PAN card must match the full name provided during registration. A mismatch will cause verification to fail.\n\t•\tKYC verification is processed by our authorised verification partners and is typically completed within minutes. In some cases, it may take up to 48 hours. You will be notified of your verification status within the App.\n\t•\tWe reserve the right to restrict or suspend your account if KYC verification fails, if we suspect fraudulent documentation, or if your information cannot be verified against PAN records.\n\t•\tKYC data is handled as Sensitive Personal Data or Information (SPDI) under applicable law. Refer to the Privacy Policy for full details."
  },
  {
    "id": 5,
    "title": "5. Invoicing Services",
    "content": "•\tPaylio allows you to create and manage professional invoices. You may add services with descriptions and amounts, specify payment terms and conditions, and send invoices to your clients.\n\t•\tYou are solely responsible for the accuracy of all invoice information, including service descriptions, pricing, tax calculations, applicable GST, and terms and conditions.\n\t•\tDefault invoice terms (e.g., \"refund will not be provided\") may be applied automatically. You may customise, add, edit, or remove these terms before sending an invoice. Paylio is not responsible for disputes arising from invoice terms you set.\n\t•\tPaylio is a tool for invoice creation and management. We are not a party to the agreement between you and your client, and we do not guarantee payment collection.\n\t•\tYou must not create invoices for fictitious services, inflate amounts, or use Paylio's invoicing features for any fraudulent billing practice."
  },
  {
    "id": 6,
    "title": "6. Wallet and Payments",
    "content": "•\tYour Paylio Wallet stores funds received from invoice payments and other authorised income sources.\n\t•\tYou may withdraw funds from your Wallet to your linked primary bank account, subject to successful KYC verification and a linked bank account.\n\t•\tAll transactions are recorded and visible in your transaction history (Wallet and All Transactions screens).\n\t•\tPaylio is not a bank and does not hold a banking licence. Wallet balances are maintained through our partnered banking infrastructure in compliance with applicable RBI guidelines.\n\t•\tWe reserve the right to hold, delay, or reverse transactions in cases of suspected fraud, regulatory requirements, AML/CFT compliance obligations, or violation of these Terms.\n\t•\tPayment processing is carried out by our authorised payment partners (including Razorpay and other RBI-authorised processors). By using payment features, you agree to comply with the terms of the applicable payment processor."
  },
  {
    "id": 7,
    "title": "7. Bank Account Linking",
    "content": "•\tYou may add one or more bank accounts to your Paylio profile. You must designate one account as your primary account for wallet withdrawals.\n\t•\tYou are responsible for ensuring the accuracy of all bank account details provided — including account number, IFSC code, and bank name.\n\t•\tPaylio is not liable for failed or misdirected transactions resulting from incorrect bank details provided by you.\n\t•\tYou may swipe through your linked accounts on the Bank Account screen and update your primary account at any time."
  },
  {
    "id": 8,
    "title": "8. Fixed Deposit Services",
    "content": "•\tPaylio provides a platform to browse Fixed Deposit (FD) plans from various banking partners, use an FD calculator to estimate returns, and manage your FD portfolio within the App.\n\t•\tFixed Deposit products are offered by our banking partners and are subject to their respective terms, conditions, interest rates, and protections. Paylio acts as a facilitator and is not the deposit-holding institution.\n\t•\tFD interest rates, tenures, and terms displayed in the App are indicative and subject to change by the respective banks without prior notice. Confirm current rates with the relevant bank before investing.\n\t•\tAll FD investments are subject to applicable tax deductions (including TDS) under Indian Income Tax laws. Paylio does not provide tax advisory services.\n\t•\tPaylio is not responsible for losses arising from FD investments, changes in bank interest rates, or the financial condition of any banking partner."
  },
  {
    "id": 9,
    "title": "9. Creator-Specific Features",
    "content": "•\tUsers who register as \"Creator\" gain access to the Media Kit builder and Content Planner tools.\n\t•\tThe Media Kit allows you to compile and share your social media statistics and professional profile with brands and collaborators. You are solely responsible for the accuracy of the information presented in your Media Kit.\n\t•\tThe Content Planner helps you schedule and organise content. Paylio does not publish content on your behalf and is not responsible for content published on any third-party platform.\n\t•\tSocial media statistics and audience metrics displayed in your Media Kit are sourced from data you provide or authorise. Paylio does not independently verify the accuracy of such metrics."
  },
  {
    "id": 10,
    "title": "10. Coupons and Promotions",
    "content": "•\tPaylio may offer promotional coupons redeemable within the App. Coupons are subject to specific terms, validity periods, and eligibility criteria as described at the point of offer.\n\t•\tCoupons have no cash value, are non-transferable, and may not be combined with other promotions unless explicitly stated.\n\t•\tPaylio reserves the right to modify, suspend, or withdraw any coupon or promotional offer at any time without prior notice."
  },
  {
    "id": 11,
    "title": "11. Prohibited Conduct",
    "content": "You agree not to:\n\t•\tProvide false, misleading, or fraudulent information during registration or KYC verification\n\t•\tUse the App for money laundering, tax evasion, hawala transactions, or any illegal financial activity under Indian law\n\t•\tCreate invoices for fictitious services or engage in fraudulent billing practices\n\t•\tAttempt to manipulate wallet balances, exploit payment processing systems, or circumvent security measures\n\t•\tShare your account access, OTP codes, or authentication tokens with third parties\n\t•\tReverse-engineer, decompile, disassemble, or tamper with the App's code, security mechanisms, or infrastructure\n\t•\tUse the App to send unsolicited communications (spam) to your clients\n\t•\tUse the App in any manner that violates applicable Indian laws and regulations, including the IT Act, 2000 and the PMLA, 2002"
  },
  {
    "id": 12,
    "title": "12. Intellectual Property",
    "content": "•\tThe Paylio App — including its design, code, branding, icons, illustrations, and user interface — is the intellectual property of Ignivox Tech Private Limited and is protected under applicable Indian copyright and trademark laws.\n\t•\tYou are granted a limited, non-exclusive, non-transferable, revocable licence to use the App for its intended personal and professional purposes, in accordance with these Terms.\n\t•\tInvoices, media kits, expense records, and content plans created by you remain your intellectual property. By using the App, you grant Paylio a limited, non-exclusive licence to process and store this content solely for the purpose of delivering our services to you.\n\t•\tYou must not reproduce, distribute, modify, or create derivative works from any part of the App without our prior written consent."
  },
  {
    "id": 13,
    "title": "13. Limitation of Liability",
    "content": "•\tPaylio is provided \"as is\" and \"as available\". We do not guarantee uninterrupted, error-free, or secure operation of the App.\n\t•\tTo the maximum extent permitted by applicable Indian law, we are not liable for any direct, indirect, incidental, special, or consequential damages arising from your use of the App, including but not limited to: failed or delayed transactions, incorrect FD calculations, withdrawal delays, data loss, or reliance on App-generated financial analytics.\n\t•\tOur total aggregate liability for any claim arising under or in connection with these Terms shall not exceed the total amount of fees paid by you to Paylio in the 12 months immediately preceding the event giving rise to the claim.\n\t•\tWe are not responsible for the acts, omissions, products, or services of third-party banking partners, payment processors, or KYC verification providers.\n\t•\tNothing in these Terms limits or excludes liability for fraud, death, or personal injury caused by our negligence, or any other liability that cannot be excluded under Indian law."
  },
  {
    "id": 14,
    "title": "14. Indemnification",
    "content": "You agree to indemnify, defend, and hold harmless Ignivox Tech Private Limited, its directors, officers, employees, and agents from and against any claims, damages, losses, liabilities, costs, and expenses (including reasonable legal fees) arising from: (a) your use of the App in violation of these Terms; (b) your violation of any applicable law; (c) inaccurate information provided by you; or (d) disputes between you and your clients arising from invoices or payments facilitated through Paylio."
  },
  {
    "id": 15,
    "title": "15. Termination",
    "content": "•\tYou may terminate your account at any time by contacting our support team through the Help and Support section in the App.\n\t•\tWe reserve the right to suspend or terminate your account, with or without prior notice, if you violate these Terms, fail KYC verification, engage in suspicious or fraudulent activity, or if required by applicable law or regulatory direction.\n\t•\tUpon termination, your access to the App will be revoked. Any remaining Wallet balance (after applicable deductions and regulatory holds) will be transferred to your primary linked bank account within a reasonable period, subject to any legal or regulatory restrictions.\n\t•\tSections 12 (Intellectual Property), 13 (Limitation of Liability), 14 (Indemnification), 16 (Dispute Resolution), and any accrued rights and obligations shall survive termination."
  },
  {
    "id": 16,
    "title": "16. Dispute Resolution",
    "content": "•\tAny dispute arising out of or relating to these Terms or your use of Paylio shall first be attempted to be resolved by raising a formal complaint through the Help and Support section in the App. Our team will endeavour to resolve the complaint within 30 days.\n\t•\tIf the dispute is not resolved within 30 days of the complaint being raised, it shall be referred to binding arbitration in accordance with the Arbitration and Conciliation Act, 1996 (as amended). The seat and venue of arbitration shall be Bengaluru, Karnataka, India. Proceedings shall be conducted in English.\n\t•\tThese Terms shall be governed by and construed in accordance with the laws of India, without regard to conflict of law principles. Subject to the arbitration clause above, both parties submit to the exclusive jurisdiction of the courts at Bengaluru, Karnataka."
  },
  {
    "id": 17,
    "title": "17. Modifications to Terms",
    "content": "We reserve the right to modify these Terms at any time. Material changes will be communicated through in-app notification or via your registered mobile number at least 14 days before the changes take effect. Your continued use of the App after the effective date of changes constitutes acceptance of the modified Terms. We recommend reviewing these Terms periodically from the 'More' section of the App."
  },
  {
    "id": 18,
    "title": "18. Contact and Support",
    "content": "For questions about these Terms, to raise a complaint, or for any support needs, use the Help and Support section within the App. You can raise a formal complaint using the built-in complaint submission feature.\nEmail: support@paylioapp.in\nGrievance Email: grievance@paylioapp.in\nWe aim to respond to all queries within 48 business hours.\n\nThese Terms have been prepared for production use. Paylio recommends periodic review by a legal practitioner experienced in Indian fintech regulations."
  }
];

export default function TermsAndConditions() {
  const [openSections, setOpenSections] = useState<Record<number, boolean>>({
    1: true, // First section open by default
  });
  const [searchQuery, setSearchQuery] = useState("");

  const toggleSection = (id: number) => {
    setOpenSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const expandAll = () => {
    const allOpen = TERMS_SECTIONS.reduce((acc, section) => {
      acc[section.id] = true;
      return acc;
    }, {} as Record<number, boolean>);
    setOpenSections(allOpen);
  };

  const collapseAll = () => {
    setOpenSections({});
  };

  const filteredSections = TERMS_SECTIONS.filter(
    (section) =>
      section.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      section.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
            Legal & Policy Documents
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
            Terms & Conditions
          </h1>
          <p className="text-slate-300 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Paylio – Terms & Conditions. Read about the rules, regulations, and terms of service that govern your use of the Paylio platform.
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
              placeholder="Search terms sections..."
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

        {/* Terms list */}
        <div className="space-y-4">
          {filteredSections.length > 0 ? (
            filteredSections.map((section) => {
              const isOpen = !!openSections[section.id];
              return (
                <div
                  key={section.id}
                  className="bg-white border border-slate-100 rounded-2xl shadow-xs hover:shadow-md/50 transition-all duration-300 overflow-hidden"
                >
                  <button
                    onClick={() => toggleSection(section.id)}
                    className="w-full flex items-center justify-between text-left p-5 md:p-6 font-bold text-[#1B2559] hover:text-blue-600 transition-colors focus:outline-none select-none cursor-pointer"
                  >
                    <span className="text-base md:text-[17px] tracking-tight">
                      {section.title}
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
                        {section.content}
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
                No matching sections found
              </h3>
              <p className="text-xs text-slate-500">
                Try searching for other terms like &quot;refund&quot;, &quot;fees&quot; or &quot;account&quot;.
              </p>
            </div>
          )}
        </div>

        {/* Contact info panel */}
        <div className="mt-12 bg-blue-50/50 border border-blue-100 rounded-2xl p-6 text-center">
          <p className="text-sm font-semibold text-[#1B2559]">
            Have questions or concerns about our Terms & Conditions?
          </p>
          <p className="text-xs text-slate-500 mt-1 mb-4">
            Our support team is here to assist you with any questions.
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
