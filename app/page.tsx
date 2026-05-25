"use client";

import React, { useState } from "react";

// Mock User Data for high-fidelity interactive experience
const MOCK_USER = {
  name: "Mayur Kumar",
  email: "mayur@getfleek.app",
  phone: "+91 98765 43210",
  developerId: "FLK-DEV-77925",
  status: "Active",
  createdDate: "October 14, 2024",
  stats: {
    fleekCoins: 1450,
    activeTrackers: 4,
    linkedAPIs: 2,
    activeIntegrations: 3,
  },
  subscriptions: [
    { name: "Netflix Premium", provider: "Netflix", cost: "₹649/mo", renewal: "June 2, 2026", status: "Active" },
    { name: "Amazon Prime Video", provider: "Amazon", cost: "₹1,499/yr", renewal: "December 18, 2026", status: "Active" },
    { name: "Disney+ Hotstar", provider: "Hotstar", cost: "₹899/yr", renewal: "August 24, 2026", status: "Active" },
    { name: "Spotify Premium (Family)", provider: "Spotify", cost: "₹179/mo", renewal: "June 12, 2026", status: "Active" },
  ],
  apiIntegrations: [
    { name: "Fleek Webhook Hook-Prod", key: "flk_live_...9f2a", status: "Active" },
    { name: "Fleek Ledger Client-iOS", key: "flk_live_...4c10", status: "Active" }
  ]
};

export default function DeveloperPortal() {
  // Navigation & Tab States
  const [activeCategory, setActiveCategory] = useState<"security" | "deletion" | "faq">("security");
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);
  
  // Interactive Flow States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [loginMethod, setLoginMethod] = useState<"phone" | "email">("phone");
  
  // Form Input States
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [otpInput, setOtpInput] = useState("");
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  
  // Simulated Loading/Transition States
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasExported, setHasExported] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  
  // Account Status State
  const [accountStatus, setAccountStatus] = useState<"active" | "deletion_scheduled">("active");

  // Set initial deletion date (30 days from now)
  const deletionDate = React.useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + 30);
    return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  }, []);

  // Form Validations
  const isLoginFormValid = () => {
    if (loginMethod === "phone") {
      return phoneInput.length >= 10 && otpInput.length === 6;
    }
    return emailInput.includes("@") && passwordInput.length >= 6;
  };

  // Handlers
  const handleRequestOtp = (e: React.MouseEvent) => {
    e.preventDefault();
    if (phoneInput.length >= 10) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setOtpSent(true);
      }, 800);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoginFormValid()) return;
    
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setWizardStep(2);
    }, 1200);
  };

  // Real Dynamic JSON Backup Generator
  const handleDownloadBackup = () => {
    setHasExported(true);
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(MOCK_USER, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `Fleek_Data_Archive_${MOCK_USER.developerId}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleConfirmDeletion = () => {
    if (deleteConfirmText !== "DELETE") return;
    
    setIsDeleting(true);
    setTimeout(() => {
      setIsDeleting(false);
      setAccountStatus("deletion_scheduled");
      setWizardStep(5);
    }, 1800);
  };

  const handleCancelDeletionRequest = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setAccountStatus("active");
      setWizardStep(1);
      setIsModalOpen(false);
      // Reset inputs
      setEmailInput("");
      setPasswordInput("");
      setPhoneInput("");
      setOtpInput("");
      setDeleteConfirmText("");
      setHasExported(false);
      setOtpSent(false);
    }, 1500);
  };

  const openDeletionWizard = () => {
    setIsModalOpen(true);
    if (accountStatus === "deletion_scheduled") {
      setWizardStep(5);
    } else {
      setWizardStep(1);
    }
  };

  const closeDeletionWizard = () => {
    if (accountStatus !== "deletion_scheduled") {
      setIsModalOpen(false);
    } else {
      // If deletion is scheduled, we force it to stay open or close cleanly but warn them
      setIsModalOpen(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-screen relative">
      {/* Premium Ambient Background Glows */}
      <div className="bg-blobs-container">
        <div className="bg-blob bg-blob-1" />
        <div className="bg-blob bg-blob-2" />
        <div className="bg-blob bg-blob-3" />
      </div>

      {/* HEADER NAVBAR */}
      <header className="border-b border-white/5 bg-zinc-950/30 backdrop-blur-xl sticky top-0 z-40 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Fleek Logo Design with premium glows */}
            <div className="flex items-center group cursor-pointer">
              <div className="relative mr-3 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-r from-mint to-teal-brand rounded-full blur-md opacity-30 group-hover:opacity-60 transition-opacity duration-300" />
                <svg width="38" height="38" viewBox="0 0 37 26" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative transform group-hover:scale-105 transition-transform duration-300">
                  <defs>
                    <linearGradient id="logoGrad" x1="0" y1="13" x2="37" y2="13" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#0d9488" />
                      <stop offset="1" stopColor="#34d399" />
                    </linearGradient>
                  </defs>
                  <path d="M24.8857 0.345703H11.9075C5.33331 0.345703 0.00390625 6.01186 0.00390625 13.0014C0.00390625 19.991 5.33331 25.6571 11.9075 25.6571H24.8857C31.4599 25.6571 36.7893 19.991 36.7893 13.0014C36.7893 6.01186 31.4599 0.345703 24.8857 0.345703Z" fill="url(#logoGrad)" />
                  <path opacity="0.57" d="M0 13.0007C-0.0007 15.5049 0.697 17.953 2.005 20.0355C3.313 22.118 5.172 23.7413 7.348 24.7003C9.524 25.6592 11.918 25.9106 14.228 25.4227C16.538 24.9348 18.66 23.7296 20.326 21.9593C21.992 20.1891 23.127 17.9334 23.587 15.4775C24.047 13.0216 23.812 10.4758 22.911 8.16211C22.01 5.84839 20.484 3.87065 18.526 2.47899C16.568 1.08733 14.266 0.344266 11.91 0.343764C10.346 0.341262 8.797 0.66689 7.351 1.302C5.905 1.93711 4.591 2.86922 3.485 4.04494C2.379 5.22066 1.501 6.6169 0.903 8.15369C0.305 9.69047 -0.001 11.3376 0 13.0007Z" fill="#34d399" />
                  <path d="M18.2833 24.7104C24.3661 24.7104 29.2971 19.4678 29.2971 13.0007C29.2971 6.53363 24.3661 1.29102 18.2833 1.29102C12.2006 1.29102 7.26953 6.53363 7.26953 13.0007C7.26953 19.4678 12.2006 24.7104 18.2833 24.7104Z" fill="#14b8a6" />
                  <path d="M25.2305 23.4956C30.6822 23.4956 35.1016 18.7969 35.1016 13.0007C35.1016 7.20457 30.6822 2.50586 25.2305 2.50586C19.7788 2.50586 15.3594 7.20457 15.3594 13.0007C15.3594 18.7969 19.7788 23.4956 25.2305 23.4956Z" fill="white" />
                </svg>
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-white font-sans bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
                fleek
              </span>
              <span className="ml-2.5 px-2 py-0.5 rounded-full text-[9px] uppercase font-bold tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Developer
              </span>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="https://web.getfleek.app/marketplace" className="text-sm font-semibold text-zinc-400 hover:text-white transition-colors duration-200">Discover</a>
            {/* Animated link to getfleek.app */}
            <a 
              href="https://getfleek.app/" 
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-1 text-sm font-semibold text-zinc-400 hover:text-emerald-400 transition-colors duration-200"
            >
              getfleek.app 
              <span className="inline-block transform group-hover:translate-x-1 transition-transform duration-200">→</span>
            </a>
            <span className="h-4 w-px bg-zinc-800" />
            <button 
              onClick={openDeletionWizard}
              className={`text-xs font-bold px-4 py-2 rounded-xl transition-all duration-300 cursor-pointer ${
                accountStatus === "deletion_scheduled" 
                  ? "bg-red-500/15 text-red-400 border border-red-500/30 hover:bg-red-500/25" 
                  : "bg-white/5 text-zinc-300 border border-white/10 hover:bg-white/10 hover:border-white/20 hover:text-white"
              }`}
            >
              {accountStatus === "deletion_scheduled" ? "● Deletion Pending" : "Portal Login"}
            </button>
          </nav>
        </div>
      </header>

      {/* BODY HERO & CONTROLS */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        
        {/* BANNER FOR ACTIVE DELETION SCHEDULE */}
        {accountStatus === "deletion_scheduled" && (
          <div className="mb-8 p-4 rounded-xl border border-red-500/30 bg-red-950/20 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-4 animate-slide-up">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500/20 text-red-400">
                ⚠️
              </span>
              <div>
                <h3 className="font-bold text-red-200">Account Deletion Scheduled</h3>
                <p className="text-xs text-red-300/80">Your Fleek profile and developer configurations are scheduled for permanent purge on <strong className="text-red-200">{deletionDate}</strong>.</p>
              </div>
            </div>
            <button
              onClick={() => {
                setIsModalOpen(true);
                setWizardStep(5);
              }}
              className="px-4 py-2 rounded-lg text-xs font-bold bg-red-600 hover:bg-red-500 text-white transition-all shadow-md shadow-red-900/20 cursor-pointer"
            >
              Cancel Deletion Request
            </button>
          </div>
        )}

        {/* HERO TITLE */}
        <div className="text-center max-w-3xl mx-auto mb-20 animate-slide-up flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-bold bg-emerald-500/5 text-emerald-400 border border-emerald-500/15 mb-6 backdrop-blur-md shadow-sm">
            <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            SECURE ACCESS PROTOCOL v1.8
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight font-display">
            Developer Privacy & <br/>
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent drop-shadow-sm">
              Data Control Hub
            </span>
          </h1>
          <p className="text-zinc-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            We prioritize absolute developer sovereignty over profile states and metadata. Safely export full JSON archives, manage webhook maps, deactivate access routes, or permanent-purge active subscriptions.
          </p>
        </div>

        {/* HELP CENTER LAYOUT SYSTEM (SIDEBAR + CONTENT PANELS) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in" style={{ animationDelay: "150ms" }}>
          
          {/* SIDEBAR NAVIGATION */}
          <aside className="lg:col-span-4 glass-panel rounded-2xl p-6 flex flex-col gap-3">
            <h2 className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-500 px-3 mb-2 font-display">
              Control Center
            </h2>
            <button
              onClick={() => setActiveCategory("security")}
              className={`flex items-center gap-3.5 w-full px-4 py-3.5 rounded-xl text-left text-xs font-bold tracking-wide transition-all duration-300 cursor-pointer ${
                activeCategory === "security"
                  ? "bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-transparent text-emerald-300 border-l-2 border-emerald-400 pl-3.5 shadow-sm shadow-emerald-500/5"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-white/5 border-l-2 border-transparent"
              }`}
            >
              <svg className={`h-4.5 w-4.5 transition-colors duration-300 ${activeCategory === "security" ? "text-emerald-400" : "text-zinc-500"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Security & Sovereignty
            </button>
            <button
              onClick={() => setActiveCategory("deletion")}
              className={`flex items-center gap-3.5 w-full px-4 py-3.5 rounded-xl text-left text-xs font-bold tracking-wide transition-all duration-300 cursor-pointer ${
                activeCategory === "deletion"
                  ? "bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-transparent text-emerald-300 border-l-2 border-emerald-400 pl-3.5 shadow-sm shadow-emerald-500/5"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-white/5 border-l-2 border-transparent"
              }`}
            >
              <svg className={`h-4.5 w-4.5 transition-colors duration-300 ${activeCategory === "deletion" ? "text-emerald-400" : "text-zinc-500"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Account Deletion
            </button>
            <button
              onClick={() => setActiveCategory("faq")}
              className={`flex items-center gap-3.5 w-full px-4 py-3.5 rounded-xl text-left text-xs font-bold tracking-wide transition-all duration-300 cursor-pointer ${
                activeCategory === "faq"
                  ? "bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-transparent text-emerald-300 border-l-2 border-emerald-400 pl-3.5 shadow-sm shadow-emerald-500/5"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-white/5 border-l-2 border-transparent"
              }`}
            >
              <svg className={`h-4.5 w-4.5 transition-colors duration-300 ${activeCategory === "faq" ? "text-emerald-400" : "text-zinc-500"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Compliance & FAQ Accordion
            </button>
          </aside>

          {/* MAIN CONTENT DISPLAY */}
          <section className="lg:col-span-8 glass-panel rounded-2xl p-6 md:p-8 min-h-[420px] transition-all">
            
            {/* CATEGORY 1: SECURITY */}
            {activeCategory === "security" && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-bold text-white mb-6 font-display flex items-center gap-2">
                  <span>🔒</span> Data Security and Sovereignty
                </h2>
                
                <p className="text-zinc-300 text-sm leading-relaxed mb-6">
                  Fleek is built on secure API architecture that coordinates subscription billing triggers without storing plaintext payment credentials. Every integration utilizes fine-grained OAuth permissions ensuring that developers only retain access to necessary transaction metadata.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/40">
                    <h3 className="font-bold text-white text-sm mb-2">Data Minimization</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      We periodically scrub historical webhook event logs and debug payload traces after 7 days, maintaining a clean system imprint.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/40">
                    <h3 className="font-bold text-white text-sm mb-2">Cryptographic Tokens</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      All connection routes with subscription providers are mapped with AES-256 tokens linked to individual encrypted wallets.
                    </p>
                  </div>
                </div>

                <div className="border-t border-zinc-800 pt-6">
                  <h4 className="font-bold text-white text-sm mb-2">Rights under Indian Digital Personal Data Protection Act (DPDPA)</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                    As a regulated entity, Fleek provides direct access keys for data correction, porting, and termination. You can request a full package export of your system entries below.
                  </p>
                  <button
                    onClick={() => {
                      setIsModalOpen(true);
                      setWizardStep(1);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 hover:bg-zinc-800/80 transition-all cursor-pointer"
                  >
                    📥 Access & Export Tools
                  </button>
                </div>
              </div>
            )}

            {/* CATEGORY 2: DELETION OPTIONS (THE COMPLIANCE PORTAL) */}
            {activeCategory === "deletion" && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-bold text-white mb-3 font-display flex items-center gap-2">
                  <span>🗑️</span> How can you delete your information?
                </h2>
                <p className="text-zinc-400 text-xs mb-6">
                  In compliance with Google Play Store&apos;s Data Safety / Account Deletion rules, we offer comprehensive web paths to access, deactivate, or delete your credentials.
                </p>

                {/* FACEBOOK STYLE OPTIONS CARDS */}
                <div className="flex flex-col gap-4">
                  
                  {/* OPTION CARD 1: ACCESS */}
                  <div className="p-5 rounded-xl border border-zinc-800 bg-zinc-900/20 hover:bg-zinc-900/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-brand/10 text-mint text-lg font-bold">
                        📥
                      </span>
                      <div>
                        <h3 className="font-bold text-white text-sm">Access and Download Data</h3>
                        <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                          Request a secure copy of your subscription tracks, coins balance, API logs, and profile attributes.
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setIsModalOpen(true);
                        setWizardStep(1);
                      }}
                      className="px-4 py-2 rounded-lg text-xs font-bold bg-zinc-850 hover:bg-zinc-800 text-white border border-zinc-800 hover:border-zinc-700 transition-all shrink-0 cursor-pointer"
                    >
                      Export Archive
                    </button>
                  </div>

                  {/* OPTION CARD 2: PAUSE / DEACTIVATE */}
                  <div className="p-5 rounded-xl border border-zinc-800 bg-zinc-900/20 hover:bg-zinc-900/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-brand/10 text-mint text-lg font-bold">
                        ⏸️
                      </span>
                      <div>
                        <h3 className="font-bold text-white text-sm">Deactivate Developer Portal</h3>
                        <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                          Temporarily disable credentials and mute automated subscription notifications. Easily reversible.
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setIsModalOpen(true);
                        setWizardStep(1);
                      }}
                      className="px-4 py-2 rounded-lg text-xs font-bold bg-zinc-850 hover:bg-zinc-800 text-white border border-zinc-800 hover:border-zinc-700 transition-all shrink-0 cursor-pointer"
                    >
                      Pause Account
                    </button>
                  </div>

                  {/* OPTION CARD 3: PERMANENT DELETE */}
                  <div className="p-5 rounded-xl border border-zinc-800/80 bg-zinc-900/20 hover:bg-zinc-900/45 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-500/10 text-red-400 text-lg font-bold">
                        🚨
                      </span>
                      <div>
                        <h3 className="font-bold text-white text-sm">Permanently Delete Account</h3>
                        <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                          Erase your profile, tracked billing histories, linked credentials, API keys, and lose all accumulated FleekCoins.
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={openDeletionWizard}
                      className="px-4 py-2 rounded-lg text-xs font-bold bg-red-950/20 text-red-400 border border-red-900/50 hover:bg-red-900/30 hover:border-red-600 transition-all shrink-0 cursor-pointer"
                    >
                      Delete Account
                    </button>
                  </div>

                </div>
              </div>
            )}

            {/* CATEGORY 3: COMPLIANCE & FAQS */}
            {activeCategory === "faq" && (
              <div className="animate-fade-in flex flex-col gap-6">
                <h2 className="text-2xl font-bold text-white font-display flex items-center gap-2">
                  <span>❓</span> Google Play Guidelines & FAQs
                </h2>

                <div className="flex flex-col gap-3.5">
                  {[
                    {
                      q: "Why is Google Play requiring an account deletion path?",
                      a: "Google Play's User Data policy mandates that if an app allows users to create an account, it must also provide an easily discoverable, public-facing web link for account deletion. This ensures developers and consumers can close accounts safely without having to reinstall the app."
                    },
                    {
                      q: "Can I request specific subscription deletion without unlinking my whole profile?",
                      a: "Yes! Under the Access and Download settings inside our mobile application, you can selectively unlink payment profiles, scrub active OTT trackers, or wipe specific webhook configurations without terminating your primary account."
                    },
                    {
                      q: "How long does it take for my configurations to be fully wiped?",
                      a: "Your deletion request triggers an instant deactivation phase followed by a 30-day grace period. Physical storage nodes, ledger arrays, and relational database backups are completely expunged within 90 days."
                    },
                    {
                      q: "Can I reinstate my account if I make a mistake?",
                      a: "Absolutely. Logging back into your account via the mobile app or web portal within the 30-day pending window will automatically terminate the deletion queue and restore full access immediately."
                    }
                  ].map((item, index) => {
                    const isOpen = expandedFaqIndex === index;
                    return (
                      <div 
                        key={index} 
                        className={`border rounded-xl overflow-hidden transition-all duration-300 ${
                          isOpen 
                            ? "border-emerald-500/25 bg-zinc-900/30" 
                            : "border-white/5 bg-zinc-900/10 hover:border-white/10"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setExpandedFaqIndex(isOpen ? null : index)}
                          className="w-full flex items-center justify-between p-5 text-left font-bold text-sm text-zinc-100 hover:text-white transition-all duration-200 cursor-pointer"
                        >
                          <span className="pr-4">{item.q}</span>
                          <svg
                            className={`h-4 w-4 text-emerald-400 shrink-0 transform transition-transform duration-300 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2.5"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        <div
                          className={`transition-all duration-300 ease-in-out ${
                            isOpen 
                              ? "max-h-52 opacity-100 border-t border-white/5" 
                              : "max-h-0 opacity-0 pointer-events-none"
                          } overflow-hidden`}
                        >
                          <p className="p-5 text-xs text-zinc-400 leading-relaxed bg-zinc-950/20">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </section>

        </div>

      </main>

      {/* FOOTER COPIED FROM DESIGN SYSTEM */}
      <footer className="mt-auto border-t border-zinc-800 bg-zinc-950 text-zinc-500 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-zinc-300 uppercase tracking-widest font-sans">
                fleek
              </span>
              <span className="text-[10px] text-zinc-500">Developer Center</span>
            </div>
            <p className="text-xs text-zinc-600 max-w-sm">
              Premium subscription tracking, marketplace integration, and security controls.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold text-zinc-400">
            <a href="/privacy-policy" className="hover:text-zinc-200 transition-colors">Privacy Policy</a>
            <a href="/terms-and-conditions" className="hover:text-zinc-200 transition-colors">Terms & Conditions</a>
            <a href="https://getfleek.app/" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">getfleek.app</a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-[10px] text-zinc-700 mt-8">
          Copyright © 2026 Fleek Technologies. All rights reserved.
        </div>
      </footer>

      {/* ========================================== */}
      {/* THE INTERACTIVE WIZARD MODAL (SLIDE-IN/GLOW) */}
      {/* ========================================== */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm transition-opacity duration-300 animate-fade-in">
          
          <div className="w-full max-w-lg glass-panel rounded-2xl shadow-2xl relative overflow-hidden animate-scale-in border border-white/10">
            
            {/* CLOSE BUTTON */}
            <button
              onClick={closeDeletionWizard}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white bg-white/5 hover:bg-white/10 h-8 w-8 rounded-full flex items-center justify-center transition-all cursor-pointer z-10 font-bold"
            >
              ✕
            </button>

            {/* PROGRESS STEPPER */}
            <div className="px-6 pt-7 pb-4 flex justify-between items-center gap-1 border-b border-white/5 bg-zinc-950/20">
              {[
                { s: 1, label: "Identity" },
                { s: 2, label: "Review" },
                { s: 3, label: "Pathway" },
                { s: 4, label: "Confirm" },
                { s: 5, label: "Finish" }
              ].map((step, idx) => {
                const isActive = wizardStep === step.s;
                const isCompleted = wizardStep > step.s;
                return (
                  <React.Fragment key={step.s}>
                    <div className="flex flex-col items-center gap-1.5 flex-1">
                      <div className={`h-7 w-7 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all duration-300 ${
                        isActive 
                          ? "bg-emerald-400 text-zinc-950 border-emerald-300 font-extrabold glow-mint" 
                          : isCompleted 
                            ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                            : "bg-zinc-900/60 text-zinc-500 border-zinc-800"
                      }`}>
                        {isCompleted ? "✓" : step.s}
                      </div>
                      <span className={`text-[8px] uppercase tracking-widest font-extrabold hidden sm:inline ${
                        isActive ? "text-emerald-400 font-black" : isCompleted ? "text-zinc-400" : "text-zinc-600"
                      }`}>
                        {step.label}
                      </span>
                    </div>
                    {idx < 4 && (
                      <div className={`h-[1px] flex-1 rounded transition-colors duration-300 ${
                        wizardStep > step.s ? "bg-emerald-500/30" : "bg-zinc-800"
                      }`} />
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* WIZARD CARD HEADER */}
            <div className="px-6 pt-5 pb-4 bg-zinc-950/10">
              <h3 className="text-base font-extrabold text-white font-display">
                {wizardStep === 1 && "Identity Verification"}
                {wizardStep === 2 && "Profile Audit Review"}
                {wizardStep === 3 && "Action Pathway Selection"}
                {wizardStep === 4 && "Purge Sequence Warning"}
                {wizardStep === 5 && "Protocol Complete"}
              </h3>
              <p className="text-[11px] text-zinc-400 mt-1">
                {wizardStep === 1 && "Secure authorization is required to access metadata."}
                {wizardStep === 2 && "Audit subscription balances and configurations mapped to you."}
                {wizardStep === 3 && "Select to pause active webhook loops or schedule a full purge."}
                {wizardStep === 4 && "Permanent deletion burns your active coins and unlink loops."}
                {wizardStep === 5 && "Your request has been securely processed by Fleek Core."}
              </p>
            </div>

            {/* WIZARD CARD CONTENT */}
            <div className="p-6 max-h-[380px] overflow-y-auto">
              
              {/* STEP 1: LOGIN FLOW */}
              {wizardStep === 1 && (
                <div className="animate-fade-in space-y-4">
                  {/* Method Selector */}
                  <div className="flex gap-2 p-1 rounded-xl bg-zinc-950 border border-white/5">
                    <button
                      type="button"
                      onClick={() => { setLoginMethod("phone"); setOtpSent(false); }}
                      className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                        loginMethod === "phone"
                          ? "bg-teal-brand text-white shadow"
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      📱 Mobile & OTP
                    </button>
                    <button
                      type="button"
                      onClick={() => setLoginMethod("email")}
                      className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                        loginMethod === "email"
                          ? "bg-teal-brand text-white shadow"
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      ✉️ Email & Password
                    </button>
                  </div>

                  <form onSubmit={handleLoginSubmit} className="space-y-4 pt-2">
                    {loginMethod === "phone" ? (
                      <>
                        <div className="space-y-1.5">
                          <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-display">Mobile Number</label>
                          <div className="flex gap-2">
                            <span className="px-3.5 py-3 rounded-xl bg-zinc-950 border border-white/5 text-xs font-semibold text-zinc-300 flex items-center">+91</span>
                            <input
                              type="tel"
                              maxLength={10}
                              placeholder="98765 43210"
                              value={phoneInput}
                              onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, ""))}
                              className="flex-1 px-4 py-3 rounded-xl bg-zinc-950/60 border border-white/5 text-xs font-semibold text-white focus:outline-none focus:border-emerald-500/40 focus:ring-1 focus:ring-emerald-500/20 transition-all placeholder-zinc-700"
                            />
                            <button
                              type="button"
                              onClick={handleRequestOtp}
                              disabled={phoneInput.length < 10 || isLoading}
                              className={`px-4 py-3 rounded-xl text-xs font-bold border transition-all duration-200 shrink-0 cursor-pointer ${
                                phoneInput.length >= 10
                                  ? "bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                                  : "bg-zinc-950 text-zinc-600 border-white/5 cursor-not-allowed"
                              }`}
                            >
                              {otpSent ? "Resend" : "Send OTP"}
                            </button>
                          </div>
                        </div>

                        {otpSent && (
                          <div className="animate-slide-up space-y-1.5">
                            <div className="flex items-center justify-between">
                              <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-display">Enter 6-Digit OTP</label>
                              <span className="text-[9px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded font-extrabold">Auto-OTP: 123456</span>
                            </div>
                            <input
                              type="text"
                              maxLength={6}
                              placeholder="123456"
                              value={otpInput}
                              onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ""))}
                              className="w-full px-4 py-3 rounded-xl bg-zinc-950/60 border border-white/5 text-sm font-bold text-center tracking-widest text-white font-mono focus:outline-none focus:border-emerald-500/40 focus:ring-1 focus:ring-emerald-500/20 transition-all placeholder-zinc-800"
                            />
                          </div>
                        )}
                      </>
                    ) : (
                      <>
                        <div className="space-y-1.5">
                          <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-display">Email Address</label>
                          <input
                            type="email"
                            placeholder="mayur@getfleek.app"
                            value={emailInput}
                            onChange={(e) => setEmailInput(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-zinc-950/60 border border-white/5 text-xs font-semibold text-white focus:outline-none focus:border-emerald-500/40 focus:ring-1 focus:ring-emerald-500/20 transition-all placeholder-zinc-700"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-display">Password</label>
                          <input
                            type="password"
                            placeholder="••••••••"
                            value={passwordInput}
                            onChange={(e) => setPasswordInput(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-zinc-950/60 border border-white/5 text-xs font-semibold text-white focus:outline-none focus:border-emerald-500/40 focus:ring-1 focus:ring-emerald-500/20 transition-all placeholder-zinc-700"
                          />
                        </div>
                      </>
                    )}

                    {/* SUBMIT BUTTON */}
                    <button
                      type="submit"
                      disabled={!isLoginFormValid() || isLoading}
                      className={`w-full py-3.5 rounded-xl text-xs font-bold shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                        isLoginFormValid() && !isLoading
                          ? "bg-gradient-to-r from-emerald-500 to-teal-500 hover:opacity-95 text-zinc-950 shadow-emerald-500/10 hover:shadow-emerald-500/15"
                          : "bg-white/5 text-zinc-600 shadow-none border border-white/5 cursor-not-allowed"
                      }`}
                    >
                      {isLoading ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-zinc-950" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Establishing Authorization...
                        </>
                      ) : (
                        "Verify & Authorize Sequence"
                      )}
                    </button>
                  </form>
                </div>
              )}

              {/* STEP 2: REVIEW USER DATA */}
              {wizardStep === 2 && (
                <div className="animate-fade-in space-y-4">
                  {/* Account overview card */}
                  <div className="p-4 rounded-xl border border-white/5 bg-zinc-950/40 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-emerald-500/10 text-emerald-400 font-extrabold flex items-center justify-center text-sm uppercase border border-emerald-500/20">
                      {MOCK_USER.name[0]}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-white text-xs">{MOCK_USER.name}</h4>
                      <p className="text-[9px] text-zinc-500 font-mono">ID: {MOCK_USER.developerId} | Join: {MOCK_USER.createdDate}</p>
                    </div>
                    <span className="ml-auto text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {MOCK_USER.status}
                    </span>
                  </div>

                  {/* Metrics grid */}
                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="p-3.5 rounded-xl border border-white/5 bg-zinc-950/20 text-center">
                      <span className="text-[9px] font-bold text-zinc-500 block uppercase tracking-wider">FleekCoins balance</span>
                      <strong className="text-lg text-amber-400 font-display mt-1 block">💎 {MOCK_USER.stats.fleekCoins}</strong>
                    </div>
                    <div className="p-3.5 rounded-xl border border-white/5 bg-zinc-950/20 text-center">
                      <span className="text-[9px] font-bold text-zinc-500 block uppercase tracking-wider">Active Trackers</span>
                      <strong className="text-lg text-emerald-400 font-display mt-1 block">🎬 {MOCK_USER.stats.activeTrackers} Plans</strong>
                    </div>
                  </div>

                  {/* Active listings warning */}
                  <div className="border border-white/5 rounded-xl p-4 bg-zinc-950/10">
                    <h5 className="font-bold text-white text-xs mb-2">Mapped configurations to be unlinked:</h5>
                    <ul className="space-y-2 text-[10px] text-zinc-400">
                      <li className="flex items-center justify-between border-b border-white/5 pb-1.5">
                        <span>• Active webhook ports</span>
                        <strong className="text-zinc-300 font-mono">{MOCK_USER.stats.linkedAPIs} active configurations</strong>
                      </li>
                      <li className="flex items-center justify-between border-b border-white/5 pb-1.5">
                        <span>• Card tokens</span>
                        <strong className="text-zinc-300 font-mono">AES-256 Wallet map</strong>
                      </li>
                      <li className="flex items-center justify-between">
                        <span>• Billing traces</span>
                        <strong className="text-zinc-300 font-mono">14 transactions recorded</strong>
                      </li>
                    </ul>
                  </div>

                  {/* Download Prompt */}
                  <div className="p-4 rounded-xl border border-emerald-500/10 bg-emerald-500/5 flex flex-col items-center text-center">
                    <h5 className="font-extrabold text-emerald-400 text-xs mb-1.5 flex items-center gap-1.5">
                      <span>📥</span> Safe Cryptographic Archive
                    </h5>
                    <p className="text-[10px] text-zinc-400 mb-3.5 leading-relaxed max-w-sm">
                      We strictly recommend grabbing an encrypted copy of your active settings before unlinking.
                    </p>
                    <button
                      type="button"
                      onClick={handleDownloadBackup}
                      className="px-4 py-2.5 rounded-lg text-[10px] font-bold bg-emerald-400 hover:bg-emerald-300 text-zinc-950 shadow-md shadow-emerald-500/5 flex items-center gap-1.5 transition-all duration-200 cursor-pointer"
                    >
                      {hasExported ? "✓ Downloaded Archive.json" : "Download System Archive (JSON)"}
                    </button>
                  </div>

                  {/* NEXT PANEL TRIGGER */}
                  <button
                    type="button"
                    onClick={() => setWizardStep(3)}
                    className="w-full py-3.5 rounded-xl text-xs font-bold bg-white/5 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white transition-all duration-200 cursor-pointer"
                  >
                    Select Action Pathway
                  </button>
                </div>
              )}

              {/* STEP 3: SELECT ACCOUNT OPTION */}
              {wizardStep === 3 && (
                <div className="animate-fade-in space-y-4">
                  
                  {/* OPTION A: PAUSE */}
                  <button
                    type="button"
                    onClick={() => {
                      setAccountStatus("active");
                      setIsModalOpen(false);
                    }}
                    className="w-full p-4 rounded-xl border border-white/5 bg-zinc-950/20 hover:border-emerald-500/20 text-left transition-all duration-300 group flex gap-3.5 cursor-pointer"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 text-base">
                      ⏸️
                    </span>
                    <div>
                      <h4 className="font-bold text-white text-xs group-hover:text-emerald-400 transition-colors duration-200">Path A: Temporary Deactivation</h4>
                      <p className="text-[10px] text-zinc-400 mt-1 leading-relaxed">
                        Pause billing loops and webhook hooks. Your active FleekCoins balance is archived and restores instantly on next login.
                      </p>
                    </div>
                  </button>

                  {/* OPTION B: DELETE */}
                  <button
                    type="button"
                    onClick={() => setWizardStep(4)}
                    className="w-full p-4 rounded-xl border border-white/5 bg-zinc-950/20 hover:border-red-500/20 text-left transition-all duration-300 group flex gap-3.5 cursor-pointer"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-500/10 text-red-400 text-base">
                      🚨
                    </span>
                    <div>
                      <h4 className="font-bold text-white text-xs group-hover:text-red-400 transition-colors duration-200">Path B: Permanent Deletion Request</h4>
                      <p className="text-[10px] text-zinc-400 mt-1 leading-relaxed">
                        Irreversibly delete profile mapping, wipe webhook configs, tear down ledger tables, and permanently burn accumulated FleekCoins.
                      </p>
                    </div>
                  </button>

                  {/* NAV BACK */}
                  <button
                    type="button"
                    onClick={() => setWizardStep(2)}
                    className="w-full py-2.5 rounded-lg text-[10px] font-semibold bg-transparent text-zinc-500 hover:text-zinc-300 transition-all duration-200 text-center cursor-pointer"
                  >
                    ← Back to Data Review
                  </button>

                </div>
              )}

              {/* STEP 4: IRREVERSIBLE ACTION WARNING */}
              {wizardStep === 4 && (
                <div className="animate-fade-in space-y-4">
                  {/* WARNING BOX */}
                  <div className="p-4.5 rounded-xl border border-red-500/20 bg-red-950/15 text-red-200">
                    <h4 className="font-extrabold text-xs mb-2.5 flex items-center gap-1.5">
                      <span>⚠️</span> Asset Destruction Sequence
                    </h4>
                    <p className="text-[10px] text-red-300/80 leading-relaxed mb-3">
                      By proceeding with deletion, the following assets will be queued for absolute destruction under security guidelines:
                    </p>
                    <ul className="space-y-1.5 text-[10px] text-red-300/90 pl-3 list-disc">
                      <li><strong>💎 {MOCK_USER.stats.fleekCoins} FleekCoins</strong> (burned instantly, cannot be restored).</li>
                      <li><strong>🎬 {MOCK_USER.stats.activeTrackers} OTT billing loops</strong> (linked tracks scrubbed).</li>
                      <li><strong>⛓️ {MOCK_USER.stats.linkedAPIs} webhook maps</strong> (teardown immediately).</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl border border-white/5 bg-zinc-950/10 text-[10px]">
                    <p className="text-zinc-400 leading-relaxed">
                      <strong>30-Day Recovery Buffer:</strong> The system maintains a 30-day buffer period. Logging back into this console or the mobile app will cancel this purge command instantly.
                    </p>
                  </div>

                  {/* UNLOCK INPUT BOX */}
                  <div className="space-y-2">
                    <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest text-center">
                      Type <strong className="text-red-400 font-mono font-extrabold">DELETE</strong> below to authorize command:
                    </label>
                    <input
                      type="text"
                      placeholder="DELETE"
                      value={deleteConfirmText}
                      onChange={(e) => setDeleteConfirmText(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-white/5 text-sm font-bold text-center tracking-widest text-white font-mono focus:outline-none focus:border-red-500/40 transition-all uppercase"
                    />
                  </div>

                  {/* FINAL DELETION RUN */}
                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setWizardStep(3)}
                      className="flex-1 py-3 rounded-xl text-xs font-bold bg-white/5 border border-white/10 hover:border-white/20 text-zinc-400 hover:text-white transition-all cursor-pointer"
                    >
                      Go Back
                    </button>
                    <button
                      type="button"
                      disabled={deleteConfirmText !== "DELETE" || isDeleting}
                      onClick={handleConfirmDeletion}
                      className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer ${
                        deleteConfirmText === "DELETE" && !isDeleting
                          ? "bg-red-500/20 hover:bg-red-500 text-white border border-red-500/30 shadow-lg shadow-red-500/5 hover:text-zinc-950 hover:border-transparent"
                          : "bg-white/5 text-zinc-600 border border-white/5 cursor-not-allowed"
                      }`}
                    >
                      {isDeleting ? (
                        <>
                          <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Purging Ledger...
                        </>
                      ) : (
                        "Authorize Full Purge"
                      )}
                    </button>
                  </div>

                </div>
              )}

              {/* STEP 5: SUCCESS STATE & CANCEL OPTION */}
              {wizardStep === 5 && (
                <div className="animate-fade-in space-y-5 text-center">
                  
                  {/* ANIMATED BIG GREEN CHECKMARK */}
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 animate-check-pop">
                    <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="font-extrabold text-white text-base">Purge Protocol Scheduled</h4>
                    <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
                      Your Fleek Developer Account credentials and assets have been put into deactivated queue status.
                    </p>
                  </div>

                  {/* Scheduled info badge */}
                  <div className="p-4 rounded-xl border border-white/5 bg-zinc-950/40 text-xs text-left max-w-md mx-auto space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1">
                      <span className="text-zinc-500">Scheduled Date:</span>
                      <strong className="text-white font-mono">{deletionDate}</strong>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1">
                      <span className="text-zinc-500">Current Status:</span>
                      <strong className="text-red-400 uppercase tracking-wider text-[10px]">Deactivated (Purge Queue)</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Security Keys:</span>
                      <strong className="text-zinc-400 font-mono">Suspended (AES-256 Lock)</strong>
                    </div>
                  </div>

                  <p className="text-[10px] text-zinc-400 max-w-xs mx-auto leading-relaxed">
                    Logging back in during the next 30 days terminates this request. Do you want to cancel the deletion request and re-activate your profile now?
                  </p>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsModalOpen(false);
                      }}
                      className="flex-1 py-3.5 rounded-xl text-xs font-bold bg-white/5 border border-white/10 hover:border-white/20 text-zinc-400 hover:text-white transition-all cursor-pointer"
                    >
                      Exit Console
                    </button>
                    <button
                      type="button"
                      onClick={handleCancelDeletionRequest}
                      className="flex-1 py-3.5 rounded-xl text-xs font-bold bg-emerald-400 hover:bg-emerald-300 text-zinc-950 shadow-lg shadow-emerald-500/5 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      {isLoading ? (
                        <>
                          <svg className="animate-spin h-3.5 w-3.5 text-zinc-950" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Reinstating Loops...
                        </>
                      ) : (
                        "Cancel Purge & Restore"
                      )}
                    </button>
                  </div>

                </div>
              )}

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
