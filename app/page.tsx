"use client";

import React, { useState } from "react";
import { 
  ShieldCheck, 
  Server, 
  Cpu, 
  Code2, 
  Sparkles, 
  MessageSquare, 
  ExternalLink, 
  ChevronRight, 
  Globe, 
  CheckCircle2,
  Terminal,
  Layers
} from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("all");

  const stats = [
    { label: "المشاريع المكتملة", value: "+50" },
    { label: "نسبة استقرار السيرفرات", value: "99.9%" },
    { label: "العملاء والشركاء", value: "+120" },
    { label: "سنوات الخبرة", value: "4+" },
  ];

  const services = [
    {
      icon: <Server className="w-8 h-8 text-blue-400" />,
      title: "تطوير وإدارة سيرفرات FiveM",
      description: "بناء سيرفرات FiveM متكاملة وبنية تحتية قوية ومستقرة، برمجة السكربتات الخاصة المخصصة وسيرفرات الـ Roleplay الاحترافية.",
      tags: ["FiveM", "QB-Core", "txAdmin", "Lua"]
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-indigo-400" />,
      title: "الحماية والتحسين (Optimization)",
      description: "تحسين أداء السيرفرات والتطبيقات لضمان أعلى FPS وأقل Ping، مع حماية متقدمة ضد الهجمات الثغرات.",
      tags: ["Performance", "Security", "Anti-Cheat"]
    },
    {
      icon: <Code2 className="w-8 h-8 text-cyan-400" />,
      title: "تطوير مواقع الويب والتطبيقات",
      description: "تصميم وتطوير لوحات تحكم ومواقع ويب حديثة وسريعة متصلة بقواعد البيانات لتسهيل إدارة مشاريعك.",
      tags: ["Next.js", "React", "Tailwind CSS", "TypeScript"]
    }
  ];

  return (
    <div className="min-h-screen bg-[#0b0f17] text-slate-100 font-sans selection:bg-blue-500 selection:text-white dir-rtl" dir="rtl">
      
      {/* Background Glows */}
      <div className="fixed top-0 right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0b0f17]/80 border-b border-slate-800/60">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">
              AN
            </div>
            <span className="text-xl font-bold tracking-wide bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              ABU NASSER
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#about" className="hover:text-blue-400 transition-colors">من نحن</a>
            <a href="#services" className="hover:text-blue-400 transition-colors">الخدمات</a>
            <a href="#stats" className="hover:text-blue-400 transition-colors">الإحصائيات</a>
            <a href="#contact" className="hover:text-blue-400 transition-colors">تواصل معنا</a>
          </nav>

          <a 
            href="#contact" 
            className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm shadow-lg shadow-blue-600/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            ابدأ مشروعك
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="about" className="relative pt-24 pb-20 px-6 max-w-7xl mx-auto text-center md:text-right flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            حلول برمجية وسيرفرات متكاملة
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-white">
            نحول أفكارك إلى <br />
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
              واقع رقمي احترافي
            </span>
          </h1>

          <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">
            متخصصون في تطوير وبناء سيرفرات FiveM المخصصة، وتطوير الأنظمة والتطبيقات السريعة ذات الكفاءة العالية مع إعطاء الأولوية القصوى للأداء والحماية.
          </p>

          <div className="flex flex-wrap gap-4 pt-4 justify-center md:justify-start">
            <a 
              href="#services" 
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold flex items-center gap-2 shadow-xl shadow-blue-600/20 hover:shadow-blue-600/40 transition-all hover:-translate-y-0.5"
            >
              استكشف خدماتنا
              <ChevronRight className="w-4 h-4 rotate-180" />
            </a>
            <a 
              href="#contact" 
              className="px-7 py-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 text-slate-200 font-semibold transition-all hover:-translate-y-0.5"
            >
              تواصل مباشر
            </a>
          </div>
        </div>

        {/* Visual Dashboard Card */}
        <div className="flex-1 w-full max-w-lg">
          <div className="relative rounded-2xl bg-gradient-to-b from-slate-800/80 to-slate-900/90 p-6 border border-slate-700/50 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-700/60 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-xs font-mono text-slate-400">system_status.active</span>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                    <Server className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">FiveM Server Core</h4>
                    <p className="text-xs text-slate-400">Optimized Framework</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
                  متصل 100%
                </span>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">استهلاك الموارد</h4>
                    <p className="text-xs text-slate-400">CPU: 12% | RAM: 2.4 GB</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium">
                  ممتاز
                </span>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">نظام الحماية والأمان</h4>
                    <p className="text-xs text-slate-400">DDoS Protection Active</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
                  محمي
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-12 border-y border-slate-800/60 bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center space-y-1">
              <h3 className="text-3xl md:text-4xl font-extrabold text-white bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                {stat.value}
              </h3>
              <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 max-w-7xl mx-auto px-6 space-y-16">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white">خدماتنا الاحترافية</h2>
          <p className="text-slate-400">نقدم حلولاً تكنولوجية متكاملة مصممة خصيصاً لتلبية تطلعاتك وإعطاء مشروعك القوة والموثوقية.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className="group p-8 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-blue-500/10 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="p-3.5 rounded-xl bg-slate-800/80 w-fit group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-800/60 flex flex-wrap gap-2">
                {service.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 max-w-5xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-slate-900/80 border border-blue-500/20 p-8 md:p-14 text-center space-y-8 relative overflow-hidden">
          <div className="space-y-3 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white">جاهز لبدء مشروعك القادم؟</h2>
            <p className="text-slate-300">تواصل معنا اليوم للحديث عن تفاصيل مشروعك والحصول على استشارة متخصصة.</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a 
              href="https://discord.gg" 
              target="_blank" 
              rel="noreferrer" 
              className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-600/30 transition-all hover:scale-105 flex items-center gap-2"
            >
              <MessageSquare className="w-5 h-5" />
              تواصل عبر الديسكورد
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-8 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} ABU NASSER. جميع الحقوق محفوظة.</p>
      </footer>

    </div>
  );
}