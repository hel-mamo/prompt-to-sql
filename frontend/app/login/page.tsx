"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { Database, Sparkles, Shield, Zap } from "lucide-react";

const loginTranslations = {
  EN: {
    tagline: "Talk to your database.",
    sub: "QueryMind turns plain language into powerful SQL using AI — no expertise required.",
    cta: "Continue with Google",
    signing: "Signing in...",
    terms: "By continuing, you agree to our Terms of Service and Privacy Policy.",
    features: [
      { icon: Sparkles, text: "AI-powered SQL generation" },
      { icon: Database, text: "Multi-database support" },
      { icon: Shield, text: "Credentials are encrypted" },
      { icon: Zap, text: "Results in seconds" },
    ],
  },
  FR: {
    tagline: "Parlez à votre base de données.",
    sub: "QueryMind transforme le langage naturel en SQL puissant grâce à l'IA — sans expertise requise.",
    cta: "Continuer avec Google",
    signing: "Connexion en cours...",
    terms: "En continuant, vous acceptez nos Conditions d'utilisation et notre Politique de confidentialité.",
    features: [
      { icon: Sparkles, text: "Génération SQL par IA" },
      { icon: Database, text: "Support multi-base de données" },
      { icon: Shield, text: "Identifiants chiffrés" },
      { icon: Zap, text: "Résultats en quelques secondes" },
    ],
  },
  AR: {
    tagline: "تحدّث إلى قاعدة بياناتك.",
    sub: "يحوّل QueryMind اللغة الطبيعية إلى SQL قوي بالذكاء الاصطناعي — دون الحاجة إلى خبرة.",
    cta: "المتابعة مع Google",
    signing: "...جارٍ تسجيل الدخول",
    terms: "بالمتابعة، أنت توافق على شروط الخدمة وسياسة الخصوصية الخاصة بنا.",
    features: [
      { icon: Sparkles, text: "توليد SQL بالذكاء الاصطناعي" },
      { icon: Database, text: "دعم قواعد بيانات متعددة" },
      { icon: Shield, text: "بيانات الاعتماد مشفرة" },
      { icon: Zap, text: "النتائج في ثوانٍ" },
    ],
  },
};

const LANG_LABELS = { EN: "English", FR: "Français", AR: "العربية" };

export default function LoginPage() {
  const { lang, setLang, isRTL } = useLanguage();
  const [loading, setLoading] = useState(false);
  const lt = loginTranslations[lang];

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      await signIn("google", { callbackUrl: "/" });
    } catch {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-[#fbfcfa] overflow-hidden relative"
      dir={isRTL ? "rtl" : "ltr"}
      style={{ fontFamily: isRTL ? "'Noto Sans Arabic', sans-serif" : undefined }}
    >
      {/* Animated background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            opacity: 0.05,
          }}
        />
        {/* Glow blobs */}
        <div
          style={{
            position: "absolute",
            top: "-10%",
            left: "-10%",
            width: "55vw",
            height: "55vw",
            background: "radial-gradient(circle, rgba(152,236,111,0.25) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-15%",
            right: "-10%",
            width: "45vw",
            height: "45vw",
            background: "radial-gradient(circle, rgba(161,168,247,0.2) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "40%",
            right: "15%",
            width: "30vw",
            height: "30vw",
            background: "radial-gradient(circle, rgba(254,240,138,0.18) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Language switcher — top bar */}
      <div className="relative z-10 flex justify-end px-6 pt-5">
        <div className="flex gap-1.5 bg-white border-2 border-black rounded-xl p-1 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
          {(["EN", "FR", "AR"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className="px-3 py-1 text-xs font-extrabold rounded-lg border-2 transition-all cursor-pointer"
              style={{
                backgroundColor: lang === l ? "#98ec6f" : "transparent",
                borderColor: lang === l ? "#000" : "transparent",
                boxShadow: lang === l ? "1px 1px 0px #000" : "none",
                color: "#000",
              }}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Main layout */}
      <div className="relative z-10 flex flex-1 items-center justify-center px-4 py-8">
        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

          {/* Left — Branding */}
          <div className={`space-y-8 ${isRTL ? "lg:order-2 text-right" : ""}`}>
            {/* Logo */}
            <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse justify-end" : ""}`}>
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)]"
                style={{ backgroundColor: "#a1a8f7" }}
              >
                <Database className="w-6 h-6 text-black" />
              </div>
              <div>
                <span className="font-extrabold text-2xl tracking-tight text-black" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  QueryMind
                </span>
                <span
                  className="ml-2 text-[0.65rem] font-extrabold px-2 py-0.5 rounded-full border-2 border-black bg-[#fef08a] shadow-[1px_1px_0px_rgba(0,0,0,1)] align-middle"
                >
                  AI
                </span>
              </div>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <h1
                className="text-4xl sm:text-5xl font-extrabold text-black leading-tight"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {lt.tagline}
              </h1>
              <p className="text-base text-gray-600 font-medium leading-relaxed max-w-sm">
                {lt.sub}
              </p>
            </div>

            {/* Feature pills */}
            <div className="grid grid-cols-2 gap-3">
              {lt.features.map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 bg-white border-2 border-black rounded-xl shadow-[2px_2px_0px_rgba(0,0,0,1)] text-black"
                  style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
                >
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 border border-black"
                    style={{ backgroundColor: "#98ec6f" }}
                  >
                    <Icon className="w-3.5 h-3.5 text-black" />
                  </div>
                  <span className="text-xs font-bold">{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Login card */}
          <div className={`flex justify-center ${isRTL ? "lg:order-1" : ""}`}>
            <div
              className="w-full max-w-sm bg-white border-2 border-black rounded-2xl shadow-[6px_6px_0px_rgba(0,0,0,1)] p-8 space-y-6"
            >
              {/* Card header */}
              <div className={`space-y-1 ${isRTL ? "text-right" : ""}`}>
                <h2
                  className="text-xl font-extrabold text-black"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {lang === "AR" ? "مرحباً بك" : lang === "FR" ? "Bienvenue" : "Welcome back"}
                </h2>
                <p className="text-sm text-gray-500 font-medium">
                  {lang === "AR"
                    ? "سجّل دخولك للمتابعة"
                    : lang === "FR"
                    ? "Connectez-vous pour continuer"
                    : "Sign in to continue to QueryMind"}
                </p>
              </div>

              {/* Divider */}
              <div className="h-[2px] bg-black w-full" />

              {/* Google button */}
              <button
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 py-3.5 px-4 bg-white border-2 border-black rounded-xl font-extrabold text-sm text-black transition-all cursor-pointer"
                style={{
                  boxShadow: loading ? "1px 1px 0px #000" : "4px 4px 0px #000",
                  transform: loading ? "translate(2px, 2px)" : "translate(0,0)",
                  opacity: loading ? 0.8 : 1,
                  flexDirection: isRTL ? "row-reverse" : "row",
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    (e.currentTarget as HTMLButtonElement).style.transform = "translate(-2px, -2px)";
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = "6px 6px 0px #000";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!loading) {
                    (e.currentTarget as HTMLButtonElement).style.transform = "translate(0,0)";
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = "4px 4px 0px #000";
                  }
                }}
                onMouseDown={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.transform = "translate(2px, 2px)";
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = "1px 1px 0px #000";
                }}
                onMouseUp={(e) => {
                  if (!loading) {
                    (e.currentTarget as HTMLButtonElement).style.transform = "translate(-2px,-2px)";
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = "6px 6px 0px #000";
                  }
                }}
              >
                {loading ? (
                  <svg
                    className="w-5 h-5 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12" cy="12" r="10"
                      stroke="currentColor" strokeWidth="3"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4l3-3-3-3V0a12 12 0 00-12 12h4z"
                    />
                  </svg>
                ) : (
                  /* Google "G" SVG */
                  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                )}
                {loading ? lt.signing : lt.cta}
              </button>

              {/* Terms */}
              <p className={`text-[11px] text-gray-400 font-medium leading-relaxed ${isRTL ? "text-right" : "text-center"}`}>
                {lt.terms}
              </p>

              {/* Decorative accent strip */}
              <div className="flex gap-1.5 justify-center pt-1">
                {["#a1a8f7", "#98ec6f", "#fef08a", "#ff7d7d", "#93c5fd"].map((c) => (
                  <div
                    key={c}
                    className="w-6 h-1.5 rounded-full border border-black"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 pb-5 text-center">
        <p className="text-xs text-gray-400 font-bold">
          QueryMind AI · powered by Next.js 16 + AI
        </p>
      </div>
    </div>
  );
}
