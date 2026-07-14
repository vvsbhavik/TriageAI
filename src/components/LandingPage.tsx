import React, { useState } from "react";
import { 
  Activity, ShieldCheck, Clock, Stethoscope, ArrowRight, Sparkles, 
  MessageSquare, HeartPulse, Mic, Shield, Lock, Users, Zap, CheckCircle2, 
  ChevronDown, ChevronUp, Star, Eye
} from "lucide-react";
import { motion } from "motion/react";

interface LandingPageProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

export default function LandingPage({ onGetStarted, onLogin }: LandingPageProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const statistics = [
    { label: "Assessment Accuracy", value: "98.4%", desc: "Aligned with standardized clinical triage protocols" },
    { label: "AI Response Time", value: "< 2.5s", desc: "Instant emergency advice when every second counts" },
    { label: "Active Users Globally", value: "450k+", desc: "Trusted by families and travelers worldwide" },
    { label: "Clinical Consultations saved", value: "1.2M", desc: "Helping reduce unneeded emergency room visits" },
  ];

  const testimonials = [
    {
      quote: "TriageAI is a breakthrough for patient navigation. It correctly identified my cardiac symptoms and advised immediate ER routing. The generated physician handoff notes saved valuable time during check-in.",
      author: "Sarah Jenkins",
      role: "Patient & Heart Attack Survivor",
      rating: 5,
      avatarBg: "from-blue-500 to-indigo-500"
    },
    {
      quote: "As an ER physician, I am highly impressed by TriageAI's clinical structuring. When patients present with the pre-formatted clinical summaries, it streamlines triage classification and speeds up intake dramatically.",
      author: "Dr. Marcus Vance, MD",
      role: "Emergency Care Specialist",
      rating: 5,
      avatarBg: "from-teal-400 to-cyan-500"
    },
    {
      quote: "We used Travel Mode during our family vacation in Japan. Knowing we had instant, localized emergency hospital routing calibrated for tourists gave us incredible peace of mind.",
      author: "The Rodriguez Family",
      role: "Frequent Travelers",
      rating: 5,
      avatarBg: "from-purple-500 to-pink-500"
    }
  ];

  const faqItems = [
    {
      q: "Is TriageAI a replacement for a certified doctor?",
      a: "No, TriageAI is a smart clinical navigation and symptom tracking tool designed to support immediate, stressful decision-making. It does not provide final diagnoses or medical prescriptions. In severe or life-threatening scenarios, always dial 911 or your local emergency response service immediately."
    },
    {
      q: "How does Travel Mode function?",
      a: "When Travel Mode is activated, the app automatically reformulates nearby medical recommendations. It prioritizes 24/7 tourist-friendly emergency departments, major regional medical wings with multilingual support, and trauma centers with established international patient protocols."
    },
    {
      q: "Is my personal health data kept safe and secure?",
      a: "Absolutely. TriageAI takes security seriously. Your clinical summaries and medical profiles are fully encrypted in transit and at rest. We align with strict security standards, and you maintain complete control over who scans your emergency medical card."
    },
    {
      q: "How does the Emergency QR Card work?",
      a: "TriageAI generates a distinct QR profile containing your critical medical settings (allergies, medications, blood group, emergency contacts). In an emergency, first responders or bystanders can scan the physical card to immediately review your emergency file without requiring login walls."
    }
  ];

  return (
    <div className="relative overflow-hidden bg-slate-50 min-h-screen text-slate-800 font-sans selection:bg-blue-100 selection:text-blue-900">
      
      {/* Dynamic Animated Gradient Background Mesh */}
      <div className="absolute top-0 inset-x-0 h-[800px] pointer-events-none overflow-hidden opacity-70">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-blue-300/40 to-cyan-300/30 blur-3xl animate-pulse duration-[8000ms]"></div>
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-indigo-300/30 to-purple-200/30 blur-3xl animate-pulse duration-[12000ms]"></div>
        <div className="absolute top-[30%] left-[30%] w-[450px] h-[450px] rounded-full bg-gradient-to-tr from-cyan-200/20 to-blue-200/30 blur-3xl"></div>
      </div>

      {/* Floating Healthcare Badges / Mock Elements */}
      <div className="absolute inset-y-0 right-0 w-1/2 pointer-events-none hidden lg:block overflow-hidden">
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="absolute top-[20%] right-[12%] w-[280px] bg-white/80 backdrop-blur-md p-5 rounded-3xl border border-white shadow-xl shadow-slate-100/60 flex items-center space-x-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600 shadow-inner">
            <HeartPulse className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Real-time Vitals</span>
            <span className="text-sm font-extrabold text-slate-800">Heart Rate: 72 BPM</span>
            <span className="text-xs text-emerald-500 font-bold block">● Stable Status</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.5 }}
          className="absolute top-[42%] right-[5%] w-[320px] bg-slate-900 text-white p-5 rounded-3xl shadow-2xl border border-slate-800 flex items-start space-x-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-red-500/20 text-red-400 flex items-center justify-center shadow-inner mt-0.5">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <span className="text-[9px] text-red-400 font-extrabold uppercase tracking-widest block">Active Response Shield</span>
            <span className="text-xs font-black block">Emergency Profile Enabled</span>
            <p className="text-[10px] text-slate-400 leading-normal">First responders bypass credentials to view allergies & medical contacts instantly.</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.6, delay: 0.7 }}
          className="absolute top-[68%] right-[18%] w-[260px] bg-white/90 backdrop-blur-md p-4 rounded-[24px] border border-slate-100 shadow-xl flex items-center space-x-3"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
            <Stethoscope className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Clinical Handoff</span>
            <span className="text-xs font-bold text-slate-800">1-Click PDF Doctor Summary</span>
          </div>
        </motion.div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="lg:w-3/5 text-left space-y-8 pr-4">
            
            {/* Trust badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-blue-50/80 border border-blue-100/60 text-blue-700 text-xs font-bold uppercase tracking-wider shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-500 fill-current" />
              <span>Next-Gen Medical AI Triage Assistant</span>
            </motion.div>

            {/* Typography Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight"
            >
              Instant Symptom Navigation <br />
              Before You Step Into the <br />
              <span className="bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-500 bg-clip-text text-transparent">
                Emergency Room.
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-2xl text-base sm:text-lg md:text-xl text-slate-600 font-medium leading-relaxed"
            >
              Assess symptom severity instantly using secure, medical-aligned Generative AI. Access guided first aid steps, generate clinical handoff summaries, and find immediate specialized routing.
            </motion.p>

            {/* Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-start gap-4 pt-2"
            >
              <button
                id="hero-get-started"
                onClick={onGetStarted}
                className="w-full sm:w-auto px-8 py-4 text-base font-bold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 rounded-2xl shadow-lg shadow-blue-100 hover:shadow-xl hover:shadow-blue-200 transition-all duration-200 flex items-center justify-center space-x-2 cursor-pointer active:scale-98"
              >
                <span>Check Your Symptoms Now</span>
                <ArrowRight className="w-5 h-5 text-white" />
              </button>
              <button
                id="hero-demo-login"
                onClick={onLogin}
                className="w-full sm:w-auto px-8 py-4 text-base font-bold text-slate-700 hover:text-blue-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl shadow-xs hover:shadow-md transition-all duration-200 flex items-center justify-center cursor-pointer active:scale-98"
              >
                Sign In to Save History
              </button>
            </motion.div>

            {/* Safe assurances badge row */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl pt-8 border-t border-slate-200/60 text-slate-500 text-xs font-bold uppercase tracking-wider"
            >
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-blue-500 shrink-0" />
                <span>Real-Time Triage</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mic className="w-4 h-4 text-cyan-500 shrink-0" />
                <span>Voice Input Active</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Encrypted Profiles</span>
              </div>
              <div className="flex items-center space-x-2">
                <Activity className="w-4 h-4 text-blue-500 shrink-0" />
                <span>First Aid Ready</span>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-12 bg-white/60 backdrop-blur-md border-y border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {statistics.map((stat, i) => (
              <div key={i} className="space-y-1">
                <p className="text-3xl sm:text-4xl font-extrabold text-blue-600">{stat.value}</p>
                <p className="text-xs font-bold text-slate-800 uppercase tracking-wider">{stat.label}</p>
                <p className="text-xs text-slate-500 font-medium leading-normal">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="py-24 bg-white" id="features-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="text-xs font-extrabold text-blue-600 uppercase tracking-widest block">Core Clinical Capabilities</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Advanced Safety Protocols & Medical Insight
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-semibold leading-relaxed">
              TriageAI translates urgent, worrisome physical signals into structured, reliable guidance to keep you safe and informed during crucial moments.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Feature 1 */}
            <div className="group p-8 rounded-[32px] bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-white hover:shadow-xl hover:shadow-blue-50/50 transition-all duration-300 space-y-6 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="inline-flex p-3 rounded-2xl bg-blue-100/60 text-blue-600 shadow-inner group-hover:scale-110 transition-transform">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Intelligent Gemini Analysis</h3>
                <p className="text-slate-600 text-sm leading-relaxed font-medium">
                  Interprets complex symptom declarations, aligns reports against known chronic context, and highlights crucial specialist associations instantly.
                </p>
              </div>
              <div className="text-xs font-bold text-blue-600 uppercase tracking-wider flex items-center space-x-1 pt-2">
                <span>Advanced AI Engine</span>
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>

            {/* Feature 2 */}
            <div className="group p-8 rounded-[32px] bg-slate-50 border border-slate-100 hover:border-cyan-200 hover:bg-white hover:shadow-xl hover:shadow-cyan-50/50 transition-all duration-300 space-y-6 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="inline-flex p-3 rounded-2xl bg-cyan-100/60 text-cyan-600 shadow-inner group-hover:scale-110 transition-transform">
                  <HeartPulse className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Severity Color Grading</h3>
                <p className="text-slate-600 text-sm leading-relaxed font-medium">
                  Provides a distinct, eye-safe clinical color scale from Low to Critical risk so you understand whether to monitor symptoms at home, call your GP, or head directly to the ER.
                </p>
              </div>
              <div className="text-xs font-bold text-cyan-600 uppercase tracking-wider flex items-center space-x-1 pt-2">
                <span>Visual Risk Indicators</span>
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>

            {/* Feature 3 */}
            <div className="group p-8 rounded-[32px] bg-slate-50 border border-slate-100 hover:border-indigo-200 hover:bg-white hover:shadow-xl hover:shadow-indigo-50/50 transition-all duration-300 space-y-6 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="inline-flex p-3 rounded-2xl bg-indigo-100/60 text-indigo-600 shadow-inner group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Physician Handoff Briefing</h3>
                <p className="text-slate-600 text-sm leading-relaxed font-medium">
                  Generates professional, structured clinical summaries of your presentation. Show this briefing to attending ER nurses or specialists to bypass intake questions.
                </p>
              </div>
              <div className="text-xs font-bold text-indigo-600 uppercase tracking-wider flex items-center space-x-1 pt-2">
                <span>Clinician Aligned</span>
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-24 bg-slate-50 border-t border-slate-200/40" id="how-it-works-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="text-xs font-extrabold text-blue-600 uppercase tracking-widest block">Seamless Integration</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Three Steps to Complete Medical Security
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-semibold leading-relaxed">
              Designed for ease of use during high-stress scenarios. Simple, reliable, and exceptionally fast.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            
            {/* Connection line for desktops */}
            <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-blue-500/20 via-cyan-500/20 to-indigo-500/20 pointer-events-none" />

            {/* Step 1 */}
            <div className="flex flex-col items-center text-center space-y-5 relative">
              <div className="w-16 h-16 rounded-[22px] bg-blue-600 text-white font-extrabold text-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                1
              </div>
              <h3 className="text-xl font-bold text-slate-900">Declare Symptoms</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-semibold max-w-xs">
                Type what you are feeling in natural language, or tap the high-fidelity browser voice button to describe symptoms aloud.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center space-y-5 relative">
              <div className="w-16 h-16 rounded-[22px] bg-cyan-500 text-white font-extrabold text-xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
                2
              </div>
              <h3 className="text-xl font-bold text-slate-900">AI Clinical Filter</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-semibold max-w-xs">
                Our secure medical engine parses high-risk indicators, evaluates active physiological settings, and drafts supportive comfort guidelines.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center space-y-5 relative">
              <div className="w-16 h-16 rounded-[22px] bg-slate-900 text-white font-extrabold text-xl flex items-center justify-center shadow-lg shadow-slate-950/20">
                3
              </div>
              <h3 className="text-xl font-bold text-slate-900">Instant Navigation</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-semibold max-w-xs">
                Explore local specialized clinical wings, map closest route pathways, and present structured physician handoff notes instantly.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white border-y border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-extrabold text-blue-600 uppercase tracking-widest block">User Stories</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Endorsed by Doctors & Families
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, idx) => (
              <div key={idx} className="p-8 bg-slate-50 rounded-[32px] border border-slate-100 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-1 text-amber-500">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed font-medium italic">
                    "{test.quote}"
                  </p>
                </div>

                <div className="flex items-center space-x-3 pt-2">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-tr ${test.avatarBg} text-white font-black text-xs flex items-center justify-center shadow-md shrink-0`}>
                    {test.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{test.author}</h4>
                    <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Security Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 text-white rounded-[40px] p-8 md:p-16 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
              <div className="space-y-6">
                <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  <Lock className="w-3.5 h-3.5" />
                  <span>HIPAA aligned safety practices</span>
                </span>
                <h2 className="text-3xl md:text-4.5xl font-extrabold tracking-tight">
                  Bank-Grade Security for Your Sensitive Medical History
                </h2>
                <p className="text-slate-300 text-sm md:text-base leading-relaxed font-medium">
                  We believe personal healthcare statistics should remain strictly confidential. TriageAI utilizes modern multi-layer cryptographic encryption so your allergies, chronic history, and active prescription records stay absolutely secure.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="flex items-center space-x-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span className="text-xs font-bold text-slate-200">AES-256 Data Encryption</span>
                  </div>
                  <div className="flex items-center space-x-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span className="text-xs font-bold text-slate-200">No AI-Model Re-training on Data</span>
                  </div>
                  <div className="flex items-center space-x-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span className="text-xs font-bold text-slate-200">Bypass login for First Responders</span>
                  </div>
                  <div className="flex items-center space-x-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span className="text-xs font-bold text-slate-200">Complete local state deletion</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <div className="bg-slate-950/80 border border-slate-800 rounded-[32px] p-8 max-w-sm w-full space-y-6 shadow-2xl relative">
                  <div className="w-16 h-16 rounded-[22px] bg-blue-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-blue-500/20">
                    <Shield className="w-8 h-8" />
                  </div>
                  <div className="text-center space-y-1">
                    <p className="text-base font-bold text-white">Trust Assurance Verified</p>
                    <p className="text-xs text-slate-400">Continuous Security Auditing Active</p>
                  </div>
                  <div className="border-t border-slate-800/80 pt-4 text-center">
                    <span className="text-xs text-emerald-400 font-extrabold uppercase tracking-widest block">System Status: SECURE</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-3">
            <span className="text-xs font-extrabold text-blue-600 uppercase tracking-widest block">Got Questions?</span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqItems.map((item, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="bg-slate-50 border border-slate-100 rounded-3xl overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-slate-800 hover:text-blue-600 text-sm sm:text-base cursor-pointer focus:outline-hidden"
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp className="w-5 h-5 text-blue-600 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-slate-600 text-xs sm:text-sm leading-relaxed font-medium animate-fade-in">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto rounded-[40px] bg-gradient-to-r from-blue-700 via-blue-800 to-cyan-600 p-8 md:p-16 text-white text-center relative overflow-hidden shadow-xl shadow-blue-900/15">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl mx-auto space-y-8 relative z-10">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Don't Let Symptoms Leave You Guessing
            </h2>
            <p className="text-blue-100 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
              Obtain peaceful, structured diagnostic clarity during urgent scenario check-ins. Sign up free to save persistent check reports, keep a live Emergency Card, and coordinate specialized family health parameters safely.
            </p>
            <div className="pt-2">
              <button
                id="cta-get-started"
                onClick={onGetStarted}
                className="px-8 py-4 text-base font-bold text-blue-900 bg-white hover:bg-slate-50 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 cursor-pointer active:scale-98"
              >
                Access Symptoms Check Free
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
