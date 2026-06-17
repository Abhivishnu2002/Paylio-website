"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ContactSupport() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "General Inquiry",
    subject: "",
    message: "",
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText("support@paylioapp.in");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      // 1. Get the Web3Forms access key securely from the server
      const keyResponse = await fetch("/api/contact");
      const keyData = await keyResponse.json();

      if (!keyResponse.ok || !keyData.success || !keyData.key) {
        throw new Error(keyData.message || "Failed to retrieve configuration keys from server.");
      }

      // 2. Submit the form directly from the client browser to Web3Forms
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          access_key: keyData.key,
          name: formData.name,
          email: formData.email,
          subject: `[Paylio Support - ${formData.category}] ${formData.subject}`,
          message: `Issue Category: ${formData.category}\n\nClient Name: ${formData.name}\nClient Email: ${formData.email}\n\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setIsSubmitted(true);
        setFormData({
          name: "",
          email: "",
          category: "General Inquiry",
          subject: "",
          message: "",
        });
      } else {
        setError(data.message || "Failed to submit support ticket. Please try again.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected network error occurred. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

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

        <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
          <span className="text-xs lg:text-sm font-bold uppercase tracking-[0.2em] text-[#FFB800] mb-3 inline-block">
            Get In Touch
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
            Contact Support
          </h1>
          <p className="text-slate-300 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Have a question or running into an issue? Tell us how we can help and our specialized support team will get right on it.
          </p>
        </div>
      </section>

      {/* Main content split layout */}
      <main className="flex-grow max-w-6xl w-full mx-auto px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Contact Information Cards */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-xl md:text-2xl font-black text-[#1B2559] tracking-tight">
              Support Information
            </h2>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed">
              We try to make managing your financial workspace as smooth as possible. Connect with us through any of these support channels.
            </p>

            {/* Email Support Card */}
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs hover:shadow-md transition-all duration-300 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#1B2559]">Email Support</h3>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Direct Channel</span>
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <a
                  href="mailto:support@paylioapp.in"
                  className="text-base font-extrabold text-[#1B2559] hover:text-blue-600 transition-colors"
                >
                  support@paylioapp.in
                </a>
                <p className="text-xs text-slate-500">
                  Write to us directly for general, technical, billing, or security queries.
                </p>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={copyEmailToClipboard}
                  className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#1B2559] bg-slate-100 hover:bg-slate-200/70 px-3 py-1.5 rounded-lg transition-colors cursor-pointer select-none"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                  </svg>
                  {copied ? "Copied!" : "Copy Email"}
                </button>
                <a
                  href="mailto:support@paylioapp.in"
                  className="flex items-center gap-1.5 text-xs font-bold text-white bg-[#1B2559] hover:bg-[#11183c] px-3 py-1.5 rounded-lg transition-colors"
                >
                  Send Email
                </a>
              </div>
            </div>

            {/* Help Center Card */}
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs hover:shadow-md transition-all duration-300 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-cyan-50 flex items-center justify-center text-cyan-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#1B2559]">Self Help Center</h3>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Instant Answers</span>
                </div>
              </div>

              <p className="text-xs text-slate-500">
                Check our detailed Help & Support section to find answers to account registration, KYC verification, refund policies, and data security.
              </p>

              <Link
                href="/faq"
                className="inline-flex items-center gap-1 text-xs font-bold text-cyan-600 hover:text-cyan-700 transition-colors"
              >
                Browse FAQ Articles
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Response Time Indicator */}
            <div className="flex items-center justify-between bg-blue-50/50 border border-blue-100 rounded-xl p-4 text-xs font-bold text-[#1B2559]">
              <span>Response Time Guarantee:</span>
              <span className="bg-[#1B2559] text-white px-2 py-0.5 rounded-md text-[10px] uppercase tracking-wider">
                &lt; 24 Hours
              </span>
            </div>

          </div>

          {/* Right Side: Interactive Ticket Submission Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-xs relative overflow-hidden">
              
              {isSubmitted ? (
                /* Success Message */
                <div className="text-center py-10 md:py-16 space-y-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-green-50 border border-green-200 flex items-center justify-center text-green-500 mx-auto">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  
                  <div className="space-y-2 max-w-md mx-auto">
                    <h3 className="text-xl md:text-2xl font-black text-[#1B2559]">
                      Support Ticket Created!
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Thank you for contacting Paylio support. We have received your inquiry and a support ticket has been dispatched. One of our engineers will reply to your email shortly.
                    </p>
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-xs font-bold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100/70 px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
                    >
                      Submit Another Ticket
                    </button>
                  </div>
                </div>
              ) : (
                /* Main Form */
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="text-xl font-bold text-[#1B2559] tracking-tight pb-3 border-b border-slate-100">
                    Create Support Ticket
                  </h2>

                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-4 text-xs font-semibold leading-relaxed animate-fade-in">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name Input */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white outline-none rounded-xl px-4 py-2.5 text-sm font-medium transition-all text-[#1B2559]"
                      />
                    </div>

                    {/* Email Input */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white outline-none rounded-xl px-4 py-2.5 text-sm font-medium transition-all text-[#1B2559]"
                      />
                    </div>
                  </div>

                  {/* Category dropdown */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Issue Category
                    </label>
                    <div className="relative">
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white outline-none rounded-xl px-4 py-2.5 text-sm font-medium transition-all text-[#1B2559] appearance-none cursor-pointer"
                      >
                        <option>General Inquiry</option>
                        <option>Invoicing & Billing</option>
                        <option>Payment Processing</option>
                        <option>Account & OTP Issues</option>
                        <option>KYC Verification Support</option>
                        <option>Security & Privacy Concerns</option>
                        <option>Other / Suggestions</option>
                      </select>
                      <svg
                        className="w-4 h-4 text-slate-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>

                  {/* Subject Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Brief summary of your query"
                      className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white outline-none rounded-xl px-4 py-2.5 text-sm font-medium transition-all text-[#1B2559]"
                    />
                  </div>

                  {/* Message Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Detailed Message
                    </label>
                    <textarea
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={5}
                      placeholder="Please explain your question or issue in detail..."
                      className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white outline-none rounded-xl px-4 py-2.5 text-sm font-medium transition-all text-[#1B2559] resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 bg-[#1B2559] hover:bg-[#11183c] text-white py-3 rounded-xl text-sm font-bold tracking-wide transition-all active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Submitting Ticket...
                        </>
                      ) : (
                        <>
                          Send Message
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
              
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
