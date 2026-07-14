import React, { useState, useEffect, useRef } from "react";
import { 
  Activity, Clock, HeartPulse, Sparkles, Mic, MicOff, Send, HelpCircle, 
  ChevronRight, CheckSquare, AlertTriangle, Printer, Copy, Check, Info,
  Search, ShieldAlert, ArrowLeft, Heart, CheckCircle2, UserCircle2
} from "lucide-react";
import { Assessment, User } from "../types";
import { Button } from "./ui/Button";
import { TextArea } from "./ui/Input";
import { Badge } from "./ui/Badge";
import { ToastType } from "./ui/Toast";
import NearbyMedicalAssistance from "./NearbyMedicalAssistance";
import { motion } from "motion/react";

// Extend window for SpeechRecognition support
declare global {
  interface Window {
    SpeechRecognition?: any;
    webkitSpeechRecognition?: any;
  }
}

interface AssessmentViewProps {
  user: User;
  onAnalysisSuccess: (assessment: Assessment) => void;
  addToast: (message: string, type?: ToastType) => void;
  onUpdateProfile?: (updates: Partial<Omit<User, "id" | "email">>) => Promise<void>;
  initialAssessment?: Assessment | null;
  resetKey?: number;
}

export default function AssessmentView({
  user,
  onAnalysisSuccess,
  addToast,
  onUpdateProfile,
  initialAssessment = null,
  resetKey,
}: AssessmentViewProps) {
  const [symptoms, setSymptoms] = useState(initialAssessment?.symptoms || "");
  const [analyzing, setAnalyzing] = useState(false);
  const [loaderStep, setLoaderStep] = useState(0);
  const [error, setError] = useState("");
  const [activeVoice, setActiveVoice] = useState(false);
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<Assessment | null>(initialAssessment);

  // Sync state if initialAssessment or resetKey changes from navigation
  useEffect(() => {
    setSymptoms(initialAssessment?.symptoms || "");
    setResult(initialAssessment);
  }, [resetKey, initialAssessment]);
  
  // Local travel mode persistence
  const [localTravelMode, setLocalTravelMode] = useState(user.travelModeEnabled || false);

  // Sync state if user.travelModeEnabled changes on dashboard
  useEffect(() => {
    setLocalTravelMode(user.travelModeEnabled || false);
  }, [user.travelModeEnabled]);

  const handleToggleTravelMode = async (enabled: boolean) => {
    setLocalTravelMode(enabled);
    if (onUpdateProfile) {
      try {
        await onUpdateProfile({ travelModeEnabled: enabled });
      } catch (e) {
        console.error("Failed to update travel mode via profile handler:", e);
      }
    } else {
      try {
        const token = localStorage.getItem("triage_auth_token");
        await fetch("/api/user/profile", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({ travelModeEnabled: enabled }),
        });
        addToast(`Travel Mode ${enabled ? "activated" : "deactivated"}.`, "info");
      } catch (e) {
        console.error("Failed to update travel mode on server:", e);
      }
    }
  };

  // References
  const recognitionRef = useRef<any>(null);
  const loaderIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const loaderMessages = [
    "Establishing secure symptom connection channel...",
    "Scanning declared physical parameters (age, biological sex)...",
    "Filtering raw inputs against critical emergency red flags...",
    "Querying Gemini clinical AI assessment frameworks...",
    "Compiling potential anatomical condition metrics...",
    "Drafting structured clinical support guidelines...",
    "Formulating concise doctor briefing handover summary..."
  ];

  // Set up loader interval when analyzing
  useEffect(() => {
    if (analyzing) {
      setLoaderStep(0);
      loaderIntervalRef.current = setInterval(() => {
        setLoaderStep((prev) => (prev < loaderMessages.length - 1 ? prev + 1 : prev));
      }, 2200);
    } else {
      if (loaderIntervalRef.current) {
        clearInterval(loaderIntervalRef.current);
      }
    }
    return () => {
      if (loaderIntervalRef.current) {
        clearInterval(loaderIntervalRef.current);
      }
    };
  }, [analyzing]);

  // Handle Speech Recognition Setup
  const toggleVoiceInput = () => {
    if (activeVoice) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setActiveVoice(false);
      addToast("Speech recognition stopped.", "info");
      return;
    }

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setError("Speech recognition is not natively supported in this browser container. Please type symptoms manually.");
      addToast("Speech recognition not supported in this browser.", "error");
      return;
    }

    try {
      const rec = new SpeechRec();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = "en-US";

      rec.onstart = () => {
        setActiveVoice(true);
        setError("");
        addToast("Listening to your symptoms...", "info");
      };

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setSymptoms((prev) => (prev ? prev + " " + transcript : transcript));
        addToast("Voice input processed successfully!", "success");
      };

      rec.onerror = (e: any) => {
        console.error("Speech Error:", e);
        setError("Could not capture speech. Please ensure microphone permissions are granted.");
        addToast("Speech recognition failed. Check mic permission.", "error");
        setActiveVoice(false);
      };

      rec.onend = () => {
        setActiveVoice(false);
      };

      recognitionRef.current = rec;
      rec.start();
    } catch (e: any) {
      setError("Error initializing voice capture.");
      console.error(e);
    }
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptoms.trim() || symptoms.trim().length < 5) {
      setError("Please describe your symptoms in greater detail (at least 5 characters).");
      addToast("Please provide more symptoms detail.", "error");
      return;
    }

    setAnalyzing(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/triage/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.id}`, // passing token
        },
        body: JSON.stringify({ symptoms }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to complete AI symptom analysis.");
      }

      setResult(data.assessment);
      onAnalysisSuccess(data.assessment);
    } catch (err: any) {
      setError(err.message || "Something went wrong during symptom processing.");
      addToast(err.message || "AI Analysis failed", "error");
    } finally {
      setAnalyzing(false);
    }
  };

  const copyDoctorSummary = () => {
    if (!result) return;
    navigator.clipboard.writeText(result.doctorSummary);
    setCopied(true);
    addToast("Clinical note copied to clipboard!", "success");
    setTimeout(() => setCopied(false), 2000);
  };

  const printAssessment = () => {
    addToast("Preparing print layout...", "info");
    window.print();
  };

  const getBadgeVariant = (level: string): "critical" | "high" | "medium" | "low" => {
    switch (level) {
      case "Critical":
        return "critical";
      case "High":
        return "high";
      case "Medium":
        return "medium";
      default:
        return "low";
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-slate-800" id="assessment-view-main">
      
      {/* 1. Header Section */}
      <div className="text-center space-y-3 mb-10">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-cyan-500 fill-current animate-pulse" />
          <span>Real-time Clinical Triage</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900">
          AI Emergency Symptom Triage
        </h1>
        <p className="text-sm md:text-base text-slate-500 max-w-xl mx-auto font-medium">
          Type or speak what you are feeling naturally. TriageAI synthesizes medical risks and coordinates immediate comfort care procedures.
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start space-x-3 text-red-700 animate-fade-in" role="alert">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-red-500" />
          <div className="text-xs font-semibold leading-relaxed">{error}</div>
        </div>
      )}

      {/* 2. Loading State Block */}
      {analyzing && (
        <div className="bg-white rounded-[32px] border border-slate-200/60 p-12 text-center shadow-xl shadow-slate-100/50 space-y-8 animate-scale-up" aria-busy="true">
          <div className="relative w-24 h-24 mx-auto">
            {/* Pulsing glow elements */}
            <div className="absolute inset-0 rounded-full border-4 border-blue-100 animate-ping opacity-70"></div>
            <div className="absolute inset-2 rounded-full border-4 border-cyan-100 animate-pulse"></div>
            {/* Core mechanical rotation */}
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-600 border-b-cyan-400 animate-spin"></div>
            <div className="absolute inset-6 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 text-white flex items-center justify-center shadow-md">
              <HeartPulse className="w-8 h-8 animate-pulse" />
            </div>
          </div>

          <div className="space-y-4 max-w-md mx-auto">
            <h3 className="text-lg font-black text-slate-900 tracking-tight">Synthesizing Diagnostic Indicators</h3>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner">
              <div
                className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-1000 rounded-full"
                style={{ width: `${((loaderStep + 1) / loaderMessages.length) * 100}%` }}
              ></div>
            </div>
            <p className="text-xs text-blue-600 font-extrabold tracking-widest uppercase mt-1 animate-pulse">
              {loaderMessages[loaderStep]}
            </p>
          </div>
          <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed font-semibold">
            Please remain calm. Our clinical parameters are analyzing your symptoms against medical safety protocols to format localized routing recommendations.
          </p>
        </div>
      )}

      {/* 3. Main Declaration Form */}
      {!analyzing && !result && (
        <div className="bg-white rounded-[32px] border border-slate-200/60 p-6 md:p-8 shadow-xl shadow-slate-100/40 space-y-6">
          <form onSubmit={handleAnalyze} className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-700 uppercase tracking-wider block">
                  Describe Your Current Symptoms
                </span>

                {/* Voice button toggle */}
                <button
                  id="voice-dictation-btn"
                  type="button"
                  onClick={toggleVoiceInput}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer focus:outline-hidden ${
                    activeVoice
                      ? "bg-red-50 text-red-600 border border-red-200 ring-4 ring-red-100/50"
                      : "bg-blue-50 text-blue-700 border border-blue-100 hover:bg-blue-100"
                  }`}
                  aria-label="Toggle speech dictation input"
                >
                  {activeVoice ? (
                    <>
                      <MicOff className="w-3.5 h-3.5 text-red-500 animate-pulse" />
                      <span className="animate-pulse">Active Capturing... (Tap to close)</span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-3.5 h-3.5 text-blue-500" />
                      <span>Use Voice Dictation</span>
                    </>
                  )}
                </button>
              </div>

              {/* Glowing TextArea with absolute positioning support */}
              <div className="relative group">
                <TextArea
                  id="symptoms-textarea"
                  rows={6}
                  required
                  placeholder="e.g., 'I am experiencing a dull crushing pressure in my chest that started 15 minutes ago, radiating down my left arm. I am also sweating heavily and feeling slightly nauseous...'"
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  className="rounded-2xl border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-sm p-4 block w-full bg-slate-50/30 hover:bg-white"
                />
              </div>

              {/* Automatic User context box */}
              <div className="p-4 bg-blue-50/40 border border-blue-100/40 rounded-2xl flex items-center space-x-3 text-xs text-blue-700 font-semibold">
                <UserCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
                <div className="leading-relaxed">
                  <strong>Integrated Patient Vitals:</strong> Registered Age: {user.age} • Gender: {user.gender} • History: {user.medicalHistory || "None declared"}. (Adjust in profile settings).
                </div>
              </div>
            </div>

            {/* Suggested Symptom Cards */}
            <div className="space-y-3">
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">
                Suggested Scenarios
              </span>
              <div className="flex flex-wrap gap-2.5">
                <button
                  id="pill-chest"
                  type="button"
                  onClick={() => {
                    setSymptoms("Sudden sharp chest pain when breathing deeply, radiating to my left shoulder, accompanied by mild shortness of breath.");
                    addToast("Loaded acute chest pain scenario.", "info");
                  }}
                  className="px-4 py-2 bg-slate-50 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 border border-slate-200 text-xs text-slate-600 rounded-xl transition-all font-bold cursor-pointer"
                >
                  Chest pain when breathing
                </button>
                <button
                  id="pill-cold"
                  type="button"
                  onClick={() => {
                    setSymptoms("Persistent dull throbbing headache, dry painful cough, heavy nasal congestion, and scratchy throat for the last 3 days.");
                    addToast("Loaded cold and sinus headache scenario.", "info");
                  }}
                  className="px-4 py-2 bg-slate-50 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 border border-slate-200 text-xs text-slate-600 rounded-xl transition-all font-bold cursor-pointer"
                >
                  Common Cold & Sore Throat
                </button>
                <button
                  id="pill-sprain"
                  type="button"
                  onClick={() => {
                    setSymptoms("I rolled my left ankle on a curb while running. It is swollen and bruised, but I can put a little bit of weight on it with moderate pain.");
                    addToast("Loaded joint ankle sprain scenario.", "info");
                  }}
                  className="px-4 py-2 bg-slate-50 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 border border-slate-200 text-xs text-slate-600 rounded-xl transition-all font-bold cursor-pointer"
                >
                  Joint / Ankle Sprain
                </button>
              </div>
            </div>

            {/* Analyze button */}
            <button
              id="analyze-symptoms-btn"
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-extrabold rounded-2xl shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 hover:scale-[1.01] active:scale-98 transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Submit for Real-time AI Triage Analysis</span>
              <Send className="w-4 h-4 text-white" />
            </button>
          </form>
        </div>
      )}

      {/* 4. Assessment Results Section */}
      {result && (
        <div className="space-y-8 animate-fade-in" id="triage-result-block">
          
          {/* Diagnostic Card Header */}
          <div className="bg-white rounded-[32px] border border-slate-200/60 p-6 md:p-8 shadow-xl shadow-slate-100/40 space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div className="space-y-1">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                  REPORT REF: #{result.id} • CHECKED ON {new Date(result.timestamp).toLocaleDateString()}
                </span>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">AI Diagnostic Assessment</h2>
              </div>

              <div className="flex items-center space-x-2 shrink-0">
                <button
                  id="print-assessment-btn"
                  onClick={printAssessment}
                  className="p-3 text-slate-500 hover:text-blue-600 hover:bg-slate-50 border border-slate-200 rounded-xl transition-all cursor-pointer"
                  title="Print Report File"
                  aria-label="Print Report File"
                >
                  <Printer className="w-4.5 h-4.5" />
                </button>
                <button
                  id="reset-assessment-btn"
                  onClick={() => {
                    setResult(null);
                    setSymptoms("");
                  }}
                  className="py-2.5 px-4.5 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-xl cursor-pointer"
                >
                  Reset / New Assessment
                </button>
              </div>
            </div>

            {/* Severity Indicators */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Box A: Association */}
              <div className="md:col-span-2 p-5 bg-blue-50/40 border border-blue-100/50 rounded-2xl space-y-1">
                <div className="flex items-center space-x-1.5 text-[10px] font-extrabold text-blue-700 uppercase tracking-wider">
                  <Activity className="w-4.5 h-4.5 animate-pulse text-blue-600" />
                  <span>Primary Symptom Association</span>
                </div>
                <h3 className="text-lg font-black text-slate-900">{result.possibleCondition}</h3>
              </div>

              {/* Box B: Risk classification */}
              <div className="p-5 bg-slate-50 border border-slate-200/50 rounded-2xl flex flex-col justify-between space-y-2">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Risk Classification</span>
                <Badge variant={getBadgeVariant(result.severityLevel)} className="w-full justify-center py-2.5 text-xs font-black uppercase tracking-wider rounded-xl">
                  {result.severityLevel} Urgency
                </Badge>
              </div>

            </div>

            {/* Specialty Consult */}
            <div className="p-5 bg-cyan-50/30 border border-cyan-100/40 rounded-2xl flex items-start space-x-4">
              <div className="p-2.5 bg-gradient-to-tr from-cyan-500 to-blue-500 text-white rounded-xl shadow-md">
                <HeartPulse className="w-5 h-5 animate-pulse" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-extrabold text-cyan-600 uppercase tracking-wider block">
                  Recommended Specialty Consult
                </span>
                <h4 className="text-base font-bold text-slate-900 leading-tight">
                  Seek: <strong className="text-blue-700 font-extrabold">{result.recommendedSpecialist}</strong>
                </h4>
                <p className="text-xs text-slate-500 leading-normal font-medium">
                  Review physical metrics and coordinate check-in options with a provider certified in this specialty.
                </p>
              </div>
            </div>

            {/* First Aid Timeline/Steps */}
            <div className="space-y-4">
              <h4 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center space-x-2 pl-1">
                <CheckSquare className="w-4 h-4 text-blue-600" />
                <span>Supportive First-Aid & Comfort Care Guidelines</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {result.firstAidGuidance.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-slate-50/50 border border-slate-100 hover:border-blue-100/60 rounded-2xl flex items-start space-x-3 transition-all group"
                  >
                    <span className="w-6 h-6 rounded-lg bg-blue-100 text-blue-700 font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                      {idx + 1}
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed font-semibold">{step}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Clinician Handover Note Box (Tech Slate Card) */}
          <div className="bg-slate-950 text-slate-100 rounded-[32px] p-6 md:p-8 space-y-4 shadow-xl border border-slate-900">
            <div className="flex justify-between items-center pb-4 border-b border-slate-800">
              <div className="space-y-1">
                <span className="text-[10px] text-cyan-400 font-extrabold uppercase tracking-widest block">
                  CLINICIAN ADMISSION BRIEFING
                </span>
                <h3 className="text-lg font-black text-white tracking-tight">Physician Handoff Briefing</h3>
              </div>
              <button
                id="copy-summary-btn"
                onClick={copyDoctorSummary}
                className="px-4 py-2.5 text-xs font-bold text-slate-200 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl flex items-center space-x-1.5 transition-all cursor-pointer focus:outline-hidden"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Copied Handoff Note!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-400" />
                    <span>Copy Handoff Brief</span>
                  </>
                )}
              </button>
            </div>

            <p className="font-mono text-xs text-slate-300 bg-slate-900/90 p-5 rounded-2xl border border-slate-800/80 leading-relaxed whitespace-pre-wrap select-all">
              {result.doctorSummary}
            </p>
            <div className="text-[11px] text-slate-400 leading-relaxed font-semibold">
              Show or forward this pre-structured medical note to clinical staff during your appointment to speed up diagnostic intake workflows.
            </div>
          </div>

          {/* Nearby Medical Assistance Widget */}
          <NearbyMedicalAssistance
            user={user}
            assessment={result}
            addToast={addToast}
            travelModeEnabled={localTravelMode}
            onToggleTravelMode={handleToggleTravelMode}
          />

          {/* Warnings & Disclaimer */}
          <div className="p-6 bg-red-50/50 border border-red-100 rounded-[32px] flex items-start space-x-3.5">
            <AlertTriangle className="w-6 h-6 text-red-500 shrink-0 mt-0.5 animate-pulse" />
            <div className="space-y-1.5">
              <h5 className="text-xs font-extrabold text-red-800 uppercase tracking-wider">Clinical Disclaimer & Regulatory Guideline</h5>
              <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                {result.disclaimer}
              </p>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
