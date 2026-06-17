"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Privacy Policy Sections from Screenshot 1
const POLICY_SECTIONS = [
  {
    "id": 1,
    "title": "1. Introduction",
    "content": "Welcome to Paylio, a financial management platform operated by Ignivox Tech Private Limited (\"Paylio\", \"we\", \"our\", or \"us\"). Paylio is designed to help freelancers and content creators in India manage invoices, wallets, bank accounts, fixed deposits, expense tracking, and creator tools — all from a single mobile application available on Android and iOS.\nThis Privacy Policy explains how we collect, use, store, share, and protect your personal data in accordance with:\n\t•\tThe Digital Personal Data Protection Act, 2023 (\"DPDP Act\")\n\t•\tThe Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011 (\"SPDI Rules\")\n\t•\tThe Information Technology Act, 2000\n\t•\tOther applicable Indian laws and RBI guidelines\n\nBy downloading, installing, or using the Paylio mobile application (\"App\"), you consent to the collection and use of your personal data as described in this Policy. If you do not agree, please do not use the App."
  },
  {
    "id": 2,
    "title": "2. Data Fiduciary and Grievance Officer",
    "content": "Under the DPDP Act, 2023, Ignivox Tech Private Limited is the Data Fiduciary responsible for determining the purposes and means of processing your personal data.\n\nRegistered Office:\nIgnivox Tech Private Limited\nPlumeria, 17 CPR Layout Road, Haralur Main Road\nOpp. Ozone Evergreens, PWD Quarters Apartment\nHSR Layout, Bengaluru, Karnataka 560102, India\n\nGrievance Officer (as required under the DPDP Act, 2023 and IT Rules):\nName: Grievance Officer, Ignivox Tech Private Limited\nEmail: grievance@paylioapp.in\nPostal Address: As above\nAvailability: Monday to Friday, 10:00 AM – 6:00 PM IST (excluding public holidays)\nThe Grievance Officer will acknowledge your complaint within 24 hours and resolve it within 30 days of receipt."
  },
  {
    "id": 3,
    "title": "3. Information We Collect",
    "content": "We collect only the data necessary to provide Paylio services. The categories below reflect what our App actually collects, based on its current features.\n\n3.1  Account Information\n\t•\tFull name (as it appears on your PAN card)\n\t•\tDate of birth\n\t•\tMobile phone number (OTP-verified)\n\t•\tEmail address (if provided)\n\t•\tUser type: Freelancer or Creator\n\t•\tGST Identification Number — GSTIN (optional, provided during registration)\n\n3.2  KYC and Identity Verification Information\nRequired to access wallet, payment, and withdrawal features:\n\t•\tPermanent Account Number (PAN)\n\t•\tPhotograph of the front side of your PAN card\n\t•\tName as returned by the PAN verification service\nKYC information constitutes Sensitive Personal Data or Information (\"SPDI\") under the SPDI Rules, 2011, and is handled with the highest level of care.\n\n3.3  Financial Information\n\t•\tBank account number, IFSC code, and bank name\n\t•\tUPI IDs\n\t•\tWallet balance and transaction history\n\t•\tInvoice details: client names, service descriptions, amounts, payment terms, and conditions\n\t•\tExpense records\nFinancial information is treated as SPDI under applicable Indian law.\n\n3.4  Tax Information\n\t•\tGSTIN (if voluntarily provided during registration)\n\n3.5  Creator-Specific Information\nApplicable to Creator accounts only:\n\t•\tSocial media account statistics and analytics\n\t•\tMedia Kit content (profile, audience demographics, brand collaboration details)\n\t•\tContent Planner schedules and posts\n\n3.6  Device and Technical Information\n\t•\tDevice type, model, and operating system version\n\t•\tApp version (currently 1.0.0+1)\n\t•\tNetwork connectivity status (checked via connectivity_plus for stable transaction processing)\n\t•\tSecure authentication tokens (access token, refresh token, temporary signup token) — stored using Flutter Secure Storage (Android Keystore / iOS Keychain)\nNote: We do not use third-party advertising SDKs or behavioural analytics trackers. The App does not use browser cookies.\n\n3.7  User-Generated Content\n\t•\tInvoice templates and service descriptions\n\t•\tPayment terms and conditions\n\t•\tComplaint submissions\n\t•\tProfile information"
  },
  {
    "id": 4,
    "title": "4. Legal Basis for Processing and Consent",
    "content": "Under the DPDP Act, 2023, we process your personal data on the following lawful bases:\n\t•\tConsent: Collected at account creation (for personal data) and before KYC (for SPDI). You will be presented with a clear, standalone consent notice before any SPDI is collected.\n\t•\tContractual necessity: To deliver the Paylio services you have requested, including invoice creation, wallet operations, fund withdrawals, and Fixed Deposit facilitation.\n\t•\tLegal obligation: To comply with the Income Tax Act, GST legislation, Prevention of Money Laundering Act (PMLA), and applicable RBI guidelines.\n\t•\tLegitimate interests: For platform security, fraud prevention, and service improvement, where our interests do not override your fundamental data protection rights.\n\nRight to Withdraw Consent: You may withdraw consent at any time by contacting grievance@paylioapp.in. Withdrawal does not affect the lawfulness of processing carried out before withdrawal. However, certain features (including wallet, withdrawals, and KYC-gated functionality) may become unavailable upon withdrawal."
  },
  {
    "id": 5,
    "title": "5. How We Use Your Information",
    "content": "We use your information strictly for the purposes for which it was collected:\n\t•\tCreating and managing your Paylio account; authenticating your identity via OTP\n\t•\tCompleting KYC verification as required by Indian financial regulations\n\t•\tProcessing invoices, payment requests, and wallet transactions\n\t•\tEnabling bank account linking and fund withdrawals to your designated bank account\n\t•\tFacilitating Fixed Deposit plan browsing, FD calculator use, and FD portfolio management\n\t•\tProviding Creator tools: Media Kit builder and Content Planner\n\t•\tGenerating financial analytics, expense reports, and transaction summaries\n\t•\tProcessing and responding to complaints and support requests\n\t•\tSending OTPs, transaction confirmations, and critical account notifications\n\t•\tApplying promotional coupons and offers to your account\n\t•\tDetecting, preventing, and investigating fraud or unauthorised access\n\t•\tComplying with legal and regulatory obligations\n\nWe will not use your personal data for marketing communications without your explicit, separate consent. We do not engage in automated decision-making that produces legal or similarly significant effects without your explicit consent, except where required by law."
  },
  {
    "id": 6,
    "title": "6. Data Storage and Security",
    "content": "We implement technical and organisational measures proportionate to the sensitivity of your data:\n\t•\tAuthentication tokens are stored using Flutter Secure Storage, which leverages the device's native secure enclave (Android Keystore on Android; Keychain on iOS)\n\t•\tAll API communications are conducted over HTTPS/TLS encrypted connections\n\t•\tPAN card images are transmitted securely and are not stored locally on your device after upload\n\t•\tSensitive financial data (including bank account numbers) is not stored in plain text\n\t•\tRole-based access controls limit employee access to personal data\n\t•\tRegular security assessments and vulnerability monitoring\n\t•\tIncident response procedures for data breaches\n\nData Breach Notification: In the event of a personal data breach likely to result in risk to your rights or interests, we will notify the Data Protection Board of India and affected users within the timeframes prescribed under the DPDP Act, 2023 and applicable rules.\nWhile we implement industry-standard safeguards, no method of electronic transmission or storage is completely secure. Please notify us immediately at grievance@paylioapp.in if you suspect unauthorised access to your account."
  },
  {
    "id": 7,
    "title": "7. Payment Processing",
    "content": "Invoice payments and wallet transactions processed through Paylio are handled by authorised third-party payment service providers operating under RBI authorisation (including, but not limited to, Razorpay and other authorised payment aggregators).\nPaylio does not store complete card numbers, CVV, or UPI PINs on its own servers. Payment credentials are transmitted securely to the relevant payment processor. By using payment features, you acknowledge that your payment data will also be processed subject to the privacy policy of the applicable payment processor."
  },
  {
    "id": 8,
    "title": "8. Fixed Deposit Services — Data Handling",
    "content": "When you browse, calculate, or invest in Fixed Deposit products via Paylio, your data (including KYC details and bank information) may be shared with the relevant banking partners offering those FD products. Paylio acts as a facilitator and is not the deposit-holding institution. FD products are subject to the respective bank's terms, conditions, and privacy practices."
  },
  {
    "id": 9,
    "title": "9. Information Sharing and Disclosure",
    "content": "We do not sell, rent, or trade your personal data. We may share your information only in the following circumstances:\n\t•\tBanking partners: For bank account verification, fund withdrawals, and Fixed Deposit services\n\t•\tPayment processors: For executing invoice payments and wallet transactions (e.g., Razorpay and authorised partners)\n\t•\tKYC verification providers: For PAN card verification as mandated by Indian financial regulations\n\t•\tCloud infrastructure providers: For application hosting and data storage (data may be stored on servers within or outside India — see Section 13)\n\t•\tGovernment and regulatory authorities: Where required by law, court order, regulatory direction, or the PMLA\n\t•\tProfessional advisors: Auditors, legal counsel, and accountants, under binding confidentiality obligations\n\t•\tWith your explicit consent: When you choose to share invoices, media kits, or other documents using the share functionality within the App\n\t•\tBusiness transfers: In the event of a merger, acquisition, or asset sale, subject to the incoming party assuming equivalent data protection obligations and providing advance notice to you\n\nAll third-party service providers are contractually required to process your data only for specified purposes and to implement appropriate security measures."
  },
  {
    "id": 10,
    "title": "10. Data Retention",
    "content": "We retain your personal data only for as long as necessary for the purposes described in this Policy or as required by applicable law:\n\t•\tAccount data: Retained for the duration of your account and for 3 years following account closure, unless a longer period is required by law.\n\t•\tFinancial records and invoice data: Retained for a minimum of 8 years as required under the Income Tax Act, 1961 and GST legislation.\n\t•\tKYC records (PAN data): Retained in accordance with PMLA and RBI guidelines — currently a minimum of 5 years from the date of the last transaction.\n\t•\tNon-essential data: Deleted within 90 days of account deletion.\n\t•\tTechnical and security logs: Retained for up to 90 days, then securely deleted.\n\nUpon expiry of the applicable retention period, data will be securely deleted or irreversibly anonymised."
  },
  {
    "id": 11,
    "title": "11. Your Rights Under the DPDP Act, 2023",
    "content": "As a Data Principal under the DPDP Act, 2023, you have the following rights:\n\t•\tRight to Access: Request a summary of the personal data we hold about you and information on how it has been processed. You can view your profile, transaction history, and bank accounts at any time through the App.\n\t•\tRight to Correction: Update your profile details through the Profile screen in the App, or contact us for corrections not possible in-app.\n\t•\tRight to Erasure: Request deletion of your account and associated data. Certain data must be retained as required by law (see Section 10).\n\t•\tRight to Data Portability: Export and share your invoices and financial documents directly from the App.\n\t•\tRight to Withdraw Consent: Withdraw consent at any time (see Section 4).\n\t•\tRight to Nominate: Nominate another individual to exercise your rights in the event of your death or incapacity, in accordance with the DPDP Act, 2023.\n\t•\tRight to Grievance Redressal: Lodge a complaint with our Grievance Officer (Section 2). If unresolved within 30 days, escalate to the Data Protection Board of India.\n\nTo exercise these rights, submit your request through the Help and Support section in the App, or email grievance@paylioapp.in. We will acknowledge within 24 hours and respond within 30 days. Identity verification may be required before acting on your request."
  },
  {
    "id": 12,
    "title": "12. Children's Privacy",
    "content": "Paylio is intended only for individuals aged 18 years or older. During sign-up, users must provide a valid date of birth, and accounts will be restricted if the user is determined to be under 18.\nWe do not knowingly collect personal data from minors. If we become aware that we have inadvertently collected data from a person under 18, we will take prompt steps to delete that data. If you believe a minor has registered on Paylio, please contact grievance@paylioapp.in immediately."
  },
  {
    "id": 13,
    "title": "13. Cross-Border Data Transfers",
    "content": "Your data may be processed or stored on servers located outside India in connection with our cloud infrastructure and third-party service providers. Where such transfers occur, we ensure appropriate contractual safeguards are in place consistent with the requirements of the DPDP Act, 2023 and any rules notified by the Central Government regarding permissible cross-border data transfers.\nWe will update this section as the DPDP Rules and the Data Protection Board's framework are further operationalised."
  },
  {
    "id": 14,
    "title": "14. Changes to This Privacy Policy",
    "content": "We may update this Privacy Policy to reflect changes in our practices or applicable law. When we make material changes, we will:\n\t•\tNotify you via in-app notification or your registered mobile number at least 14 days before the changes take effect\n\t•\tDisplay a prominent notice within the App\n\t•\tUpdate the version number and 'Last Updated' date at the top of this Policy\n\nYour continued use of Paylio after the effective date constitutes acceptance of the updated Policy. If you do not agree, you may close your account and request deletion of your data."
  },
  {
    "id": 15,
    "title": "15. Contact Us",
    "content": "For general support:\nHelp and Support section in the App, or raise a complaint via the built-in complaint form.\nEmail: support@paylioapp.in\n\nFor privacy and data protection matters:\nEmail: grievance@paylioapp.in\nPostal: Ignivox Tech Private Limited, Plumeria, 17 CPR Layout Road, Haralur Main Road, HSR Layout, Bengaluru, Karnataka 560102, India\nWe aim to respond to all queries within 48 business hours.\n\nThis document has been prepared for production use. Paylio recommends periodic review by a data protection practitioner experienced in Indian fintech law as DPDP Rules are operationalised."
  }
];

export default function PrivacyPolicy() {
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
    const allOpen = POLICY_SECTIONS.reduce((acc, section) => {
      acc[section.id] = true;
      return acc;
    }, {} as Record<number, boolean>);
    setOpenSections(allOpen);
  };

  const collapseAll = () => {
    setOpenSections({});
  };

  const filteredSections = POLICY_SECTIONS.filter(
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
            Privacy Policy
          </h1>
          <p className="text-slate-300 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Paylio – Privacy Policy. Learn how we collect, secure, and protect your personal information on our platform.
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
              placeholder="Search policy sections..."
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

        {/* Policy list */}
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
                Try searching for other terms like &quot;payment&quot;, &quot;cookies&quot; or &quot;data&quot;.
              </p>
            </div>
          )}
        </div>

        {/* Contact info panel */}
        <div className="mt-12 bg-blue-50/50 border border-blue-100 rounded-2xl p-6 text-center">
          <p className="text-sm font-semibold text-[#1B2559]">
            Have questions or concerns about our Privacy Policy?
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
