"use client";

import {
  Briefcase,
  MapPin,
  Clock,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  GraduationCap,
  Award,
  Users,
  Send,
  Globe2,
  BellRing,
  Mail,
  Phone,
} from "lucide-react";

const PHONE = "+91 99599 00081";
const EMAIL = "contact@effortindia.org";

export default function CareersClient() {
  return (
    <div className="min-h-screen bg-[#fcf8f0] text-[#221c0c] relative overflow-hidden">
      {/* Dynamic Ambient Glow Lines */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
      </div>

      {/* --- HERO BANNER --- */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border-2 border-[#e5d4a1] text-xs font-black uppercase tracking-[0.2em] text-[#8a6a1f] shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#c9a24a]" /> Youth & Professional Careers Portal
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#221c0c] max-w-4xl mx-auto leading-[1.12]">
          Shape the Future of Rural India: <span className=" text-amber-600">Purpose-Driven Careers</span>
        </h1>
        <p className="text-base sm:text-lg text-[#5b6a60] max-w-3xl mx-auto font-medium leading-relaxed">
          Turn your academic passion into ground reality. University fellowships, student internships, and full-time field roles with EFFORT NGO across 10 operational states — opening soon.
        </p>

        {/* Quick Jump Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <a
            href="#job-openings"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-emerald-600 to-teal-700 text-white font-black text-xs uppercase tracking-wider shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            See Current Status <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#why-join"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/80 border-2 border-[#e5d4a1] text-[#5a461e] font-black text-xs uppercase tracking-wider hover:bg-white hover:border-[#d4af6a] transition-all"
          >
            Why Join EFFORT Team?
          </a>
        </div>
      </section>

      {/* --- WHY JOIN EFFORT? (YOUTH PERKS & BENEFIT CARDS) --- */}
      <section id="why-join" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 rounded-[28px] bg-white/90 border-2 border-[#e5d4a1] shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="font-black text-[#221c0c] text-base">TISS Empaneled Certificate</h3>
            <p className="text-xs text-[#5b6a60] font-medium leading-relaxed">
              Official university internship completion certificates, capstone credits & recommendation letters.
            </p>
          </div>

          <div className="p-6 rounded-[28px] bg-white/90 border-2 border-[#e5d4a1] shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-black text-[#221c0c] text-base">Monthly Stipends & Allowances</h3>
            <p className="text-xs text-[#5b6a60] font-medium leading-relaxed">
              Fair stipends for student fellows (₹12,000/mo) and full travel & accommodation allowances for field staff.
            </p>
          </div>

          <div className="p-6 rounded-[28px] bg-white/90 border-2 border-[#e5d4a1] shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-black text-[#221c0c] text-base">Direct Veteran Mentorship</h3>
            <p className="text-xs text-[#5b6a60] font-medium leading-relaxed">
              Work alongside senior agronomists, hydrologists, and social scientists with 27 years of ground experience.
            </p>
          </div>

          <div className="p-6 rounded-[28px] bg-white/90 border-2 border-[#e5d4a1] shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-50 border border-purple-200 text-purple-700 flex items-center justify-center">
              <Globe2 className="w-5 h-5" />
            </div>
            <h3 className="font-black text-[#221c0c] text-base">Multi-State Ground Exposure</h3>
            <p className="text-xs text-[#5b6a60] font-medium leading-relaxed">
              Hands-on immersion across 10 Indian states, 42 FPOs, 1,275 SHGs, and 2,702 water structures.
            </p>
          </div>
        </div>
      </section>

      {/* --- COMING SOON NOTICE --- */}
      <section id="job-openings" className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center rounded-[36px] p-10 sm:p-14 bg-white/90 border-2 border-[#e5d4a1] shadow-sm space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 border-2 border-amber-200 text-amber-700 flex items-center justify-center mx-auto">
            <BellRing className="w-7 h-7" />
          </div>
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-xs font-black uppercase tracking-[0.2em] text-emerald-900 shadow-xs">
            <Briefcase className="w-4 h-4 text-emerald-600" /> Careers Portal
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#221c0c]">No Open Positions Right Now</h2>
          <p className="text-sm sm:text-base text-[#5b6a60] font-medium max-w-xl mx-auto leading-relaxed">
            We&apos;re not hiring for fellowships, internships, or field roles at the moment — new openings are coming soon. Email us your CV and we&apos;ll reach out the moment a role opens up.
          </p>
          <a
            href="#application-form"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#221c0c] hover:bg-black text-[#f7e4a3] border border-[#d4af6a] font-black text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all"
          >
            Send Your CV <ArrowRight className="w-4 h-4 text-amber-400" />
          </a>
        </div>
      </section>

      {/* --- SEND YOUR CV: EMAIL OR CALL --- */}
      <section id="application-form" className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-[40px] p-8 sm:p-12 bg-white/95 border-2 border-[#e5d4a1] shadow-[0_30px_70px_-20px_rgba(180,140,40,0.25)] space-y-8">
          <div className="text-center space-y-3">
            <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-100 border border-amber-300 text-xs font-black uppercase tracking-wider text-amber-900">
              <Send className="w-3.5 h-3.5 text-amber-700" /> Email or Call the HR Desk
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#221c0c]">
              Send Your CV by Email
            </h2>
            <p className="text-sm text-[#5b6a60] font-medium max-w-xl mx-auto">
              No roles are open right now, but you can email your CV with a few lines about the area that interests you (fellowship, internship, field, research or admin). We keep it on file and reach out when a matching role opens. Questions? Call us.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <a
              href={`mailto:${EMAIL}?subject=${encodeURIComponent("CV - Careers at EFFORT NGO")}`}
              className="group p-6 rounded-3xl bg-stone-50 border-2 border-stone-200 hover:border-[#d4af6a] transition-colors space-y-2"
            >
              <div className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <p className="text-xs font-black uppercase tracking-wider text-[#8a6a1f]">Email your CV</p>
              <p className="text-lg font-black text-[#221c0c] break-all group-hover:text-amber-700 transition-colors">{EMAIL}</p>
              <p className="text-xs text-[#5b6a60] font-medium">Attach your CV or share a LinkedIn / Drive link</p>
            </a>
            <a
              href={`tel:${PHONE.replace(/\s/g, "")}`}
              className="group p-6 rounded-3xl bg-stone-50 border-2 border-stone-200 hover:border-[#d4af6a] transition-colors space-y-2"
            >
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <p className="text-xs font-black uppercase tracking-wider text-[#8a6a1f]">Call us</p>
              <p className="text-lg font-black text-[#221c0c] group-hover:text-amber-700 transition-colors">{PHONE}</p>
              <p className="text-xs text-[#5b6a60] font-medium">Mon &ndash; Sat: 9:00 AM &ndash; 6:00 PM IST</p>
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`mailto:${EMAIL}?subject=${encodeURIComponent("CV - Careers at EFFORT NGO")}`}
              className="flex-1 py-4 rounded-full bg-[#221c0c] hover:bg-black text-[#f7e4a3] border border-[#d4af6a] font-black text-xs uppercase tracking-wider shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4 text-amber-400" /> Email Your CV
            </a>
            <a
              href={`tel:${PHONE.replace(/\s/g, "")}`}
              className="flex-1 py-4 rounded-full bg-gradient-to-r from-emerald-600 to-teal-700 text-white font-black text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" /> Call {PHONE}
            </a>
          </div>
        </div>
      </section>

      {/* --- STATUTORY ACCREDITATION FOOTER --- */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-[36px] p-8 sm:p-10 bg-[#1a140b] text-white border-2 border-[#d4af6a]/60 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.8)] text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#d4af6a]/20 border border-[#d4af6a]/50 text-xs font-black uppercase tracking-[0.2em] text-[#f7e4a3]">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> Verified Legal Standing & Academic Accreditation
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-[#f7e4a3]">
            EFFORT NGO Statutory Credentials
          </h3>
          <p className="text-sm sm:text-base text-stone-300 max-w-3xl mx-auto leading-relaxed font-medium">
            EFFORT NGO maintains active Society Registration (340/1999), Section 80G Tax Exemption, Section 12AB Registration, FCRA Renewal, MCA Form CSR-1 Approval (CSR00034988), NITI Aayog DARPAN ID, and TISS National Hub Empanlement.
          </p>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs font-black text-[#d4af6a] border-t border-[#d4af6a]/30">
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Society Reg 340/1999</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> 80G Tax Exempt</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Section 12AB Approved</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> FCRA Registered</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> NITI Aayog Darpan ID</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> MCA Form CSR-1</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> TISS Empaneled</span>
          </div>
        </div>
      </section>
    </div>
  );
}
