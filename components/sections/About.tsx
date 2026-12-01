"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Award } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { skillCategories } from "@/data/skills";
import { certificates } from "@/data/certificates";

interface AboutProps {
  activeTab?: "about" | "skills" | "cert";
  onTabChange?: (tab: "about" | "skills" | "cert") => void;
}

export function About({ activeTab: controlledTab, onTabChange }: AboutProps) {
  const [internalTab, setInternalTab] = useState<"about" | "skills" | "cert">("about");
  const currentTab = controlledTab ?? internalTab;
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  const handleTabClick = (tab: "about" | "skills" | "cert") => {
    if (onTabChange) {
      onTabChange(tab);
    } else {
      setInternalTab(tab);
    }
  };

  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-x-clip">
      {/* Subtle Editorial Section Divider */}
      <div aria-hidden="true" className="absolute top-0 inset-x-0 flex justify-center pointer-events-none">
        <div className="w-full max-w-5xl h-px bg-gradient-to-r from-transparent via-[#f5ebe0]/15 to-transparent" />
        <div className="absolute top-0 w-48 h-px bg-gradient-to-r from-transparent via-[#7a0c12]/70 to-transparent blur-[0.5px]" />
      </div>

      {/* Organic Top Transition Glow from Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 65% 100% at 50% 0%, rgba(76, 5, 9, 0.16) 0%, transparent 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: 3D Flip Portrait Card - Vertically Centered & Compact */}
          <div className="lg:col-span-4 flex justify-center relative lg:mt-[clamp(9rem,14vw,11.25rem)]">
            {/* Subtle Ambient Burgundy Backlight behind Portrait Card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[125%] h-[115%] rounded-full opacity-75 blur-[110px] sm:blur-[120px] -z-10"
              style={{
                background:
                  "radial-gradient(circle, rgba(122, 12, 18, 0.25) 0%, rgba(76, 5, 9, 0.14) 48%, transparent 74%)",
              }}
            />
            <div
              className={`card-flip-wrapper w-full max-w-[240px] sm:max-w-[270px] lg:max-w-[295px] aspect-[4/5] cursor-pointer transition-[filter] duration-500 hover:drop-shadow-[0_0_24px_rgba(122,12,18,0.35)] ${
                isFlipped ? "is-flipped" : ""
              }`}
              onClick={() => setIsFlipped((prev) => !prev)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setIsFlipped((prev) => !prev);
                }
              }}
              aria-label="Kartu profil interaktif, klik untuk membalik"
            >
              <div className="card-flip-inner relative w-full h-full">
                {/* Front Face: Flip Pertama (Foto 1 - Portrait Selfie HD) */}
                <div className="card-face absolute inset-0 rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0a0a0a] select-none shadow-2xl">
                  <Image
                    src="/images/profile/portrait.webp"
                    alt={`Potret ${personalInfo.name}`}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, 400px"
                    priority
                    unoptimized
                  />
                </div>

                {/* Back Face: Flip Kedua (Foto 2 - Sunset HD) */}
                <div className="card-face card-back absolute inset-0 rounded-2xl overflow-hidden border border-white/[0.12] bg-[#0a0a0a] select-none shadow-2xl">
                  <Image
                    src="/images/profile/portrait-sunset.webp"
                    alt={`${personalInfo.name} Sunset`}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, 400px"
                    priority
                    unoptimized
                  />
                </div>
              </div>
            </div>
          </div>

        {/* Right Column: Wider Tabbed Content Container with Consistent Height */}
        <div className="lg:col-span-8 flex flex-col justify-start lg:min-h-[500px]">
          {/* Editorial Section Heading - Sejajar Vertikal dengan Isi About Me */}
          <div className="mb-6 sm:mb-8">
            <h2 className="heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-[2px] font-light text-[#f5ebe0] lowercase leading-none inline-flex items-center gap-2.5 sm:gap-4 flex-wrap">
              <span>about</span>
              <span className="cursive-text text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#f5ebe0] lowercase">
                me
              </span>
            </h2>
          </div>

          {/* Enhanced Nav Buttons Container */}
          <div className="about-nav-container inline-flex items-center gap-2 p-1.5 rounded-2xl bg-white/[0.03] border border-white/[0.08] mb-8 w-fit">
            <button
              type="button"
              onClick={() => handleTabClick("about")}
              className={`px-5 py-2.5 rounded-xl font-sans text-xs sm:text-sm tracking-[1.5px] uppercase transition-all duration-300 cursor-pointer ${currentTab === "about"
                ? "bg-white/[0.09] text-white font-medium shadow-sm"
                : "text-[#f5ebe0]/50 hover:text-[#f5ebe0] hover:bg-white/[0.04]"
                }`}
            >
              about me
            </button>
            <button
              type="button"
              onClick={() => handleTabClick("skills")}
              className={`px-5 py-2.5 rounded-xl font-sans text-xs sm:text-sm tracking-[1.5px] uppercase transition-all duration-300 cursor-pointer ${currentTab === "skills"
                ? "bg-white/[0.09] text-white font-medium shadow-sm"
                : "text-[#f5ebe0]/50 hover:text-[#f5ebe0] hover:bg-white/[0.04]"
                }`}
            >
              skills
            </button>
            <button
              type="button"
              onClick={() => handleTabClick("cert")}
              className={`px-5 py-2.5 rounded-xl font-sans text-xs sm:text-sm tracking-[1.5px] uppercase transition-all duration-300 cursor-pointer ${currentTab === "cert"
                ? "bg-white/[0.09] text-white font-medium shadow-sm"
                : "text-[#f5ebe0]/50 hover:text-[#f5ebe0] hover:bg-white/[0.04]"
                }`}
            >
              certifications
            </button>
          </div>

          {/* Tab 1: About Me Paragraphs */}
          {currentTab === "about" && (
            <div className="space-y-6 text-[#f5ebe0]/80 normal-text text-sm sm:text-base leading-relaxed animate-fadeIn">
              <p>
                I am a Computer Science graduate from Institut Teknologi Bacharuddin Jusuf Habibie with a GPA of 3.73/4.00 and a strong interest in Software Engineering and digital solution development. I have experience developing web-based and mobile applications through internships and academic projects.
              </p>
              <p>
                My experience includes contributing to the development of the Electronic-Based Government System (SPBE) platform for Parepare City at the Department of Communication and Informatics, as well as an Information System and Internship Registration System at the Parepare District Court. I also developed an academic project: a Flutter-based student attendance application featuring multi-factor validation through geofencing, device validation, and selfie verification.
              </p>
              <p>
                Beyond my academic and professional experience, I was actively involved in the Habibie Engineering Robotic Organization (HERO) as a member of the Public Relations Division, participating in educational activities, training sessions, seminars, and robotics competitions.
              </p>
              <p>
                My technical skills include React.js, Flutter, PHP, Laravel, Python, SQL, Figma, AutoCAD, and Git/GitHub. I also bring strong analytical thinking, problem-solving, adaptability, and attention to detail, with the ability to work independently and collaboratively in a team. I am committed to continuous learning and growth while contributing to the development of innovative, effective, and impactful digital solutions.
              </p>
            </div>
          )}

          {/* Tab 2: Skills Grid */}
          {currentTab === "skills" && (
            <div className="animate-fadeIn space-y-6">
              <p className="text-xs tracking-[1.5px] uppercase text-[#f5ebe0]/60 font-sans">
                Core Technologies & Tools
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
                {skillCategories.flatMap((cat) => cat.skills).map((skill) => (
                  <div
                    key={skill.name}
                    className="flex flex-col items-center justify-center gap-2 p-3.5 rounded-xl hover:bg-white/[0.07] hover:border-[#7a0c12]/60 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(122,12,18,0.12)] transition-all duration-300 text-center cursor-default group"
                    title={skill.description}
                  >
                    <div className="w-7 h-7 sm:w-8 sm:h-8 relative flex items-center justify-center">
                      {skill.iconUrl ? (
                        <Image
                          src={skill.iconUrl}
                          alt={skill.name}
                          width={32}
                          height={32}
                          className="w-full h-full object-contain filter group-hover:scale-110 transition-transform"
                          unoptimized
                        />
                      ) : (
                        <div className="w-6 h-6 rounded-full bg-[#7a0c12]/30 flex items-center justify-center text-xs text-[#f5ebe0]">
                          {skill.name.charAt(0)}
                        </div>
                      )}
                    </div>
                    <span className="font-sans text-[11px] sm:text-xs text-[#f5ebe0]/80 group-hover:text-white transition-colors truncate max-w-full">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Certifications Highlights - Reference Style */}
          {currentTab === "cert" && (
            <div className="animate-fadeIn space-y-6">
              <p className="text-xs tracking-[1.5px] uppercase text-[#f5ebe0]/60 font-sans">
                Featured Certifications & Credentials
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {certificates.map((cert) => (
                  <a
                    key={cert.id}
                    href={cert.credentialUrl ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"                
                    className="rounded-xl sm:rounded-2xl overflow-hidden bg-[#141414]/90 border border-white/[0.08] hover:border-[#7a0c12]/60 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(122,12,18,0.15)] transition-all duration-300 group flex flex-col shadow-lg"
                  >
                    {/* Top Certificate Preview Image */}
                    <div className="relative w-full aspect-[16/10] bg-white overflow-hidden">
                      {cert.image ? (
                        <Image
                          src={cert.image}
                          alt={cert.title}
                          fill
                          className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, 320px"
                          unoptimized
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-[#1a1a1a]">
                          <Award className="w-8 h-8 text-[#7a0c12]" />
                        </div>
                      )}
                    </div>

                    {/* Bottom Clean Title & Issuer */}
                    <div className="p-4 flex-1 flex flex-col justify-center text-left">
                      <h4 className="font-sans text-sm font-medium text-[#f5ebe0] leading-snug group-hover:text-white transition-colors line-clamp-2">
                        {cert.title}
                      </h4>
                      <p className="font-sans text-xs text-[#f5ebe0]/55 mt-1.5">
                        {cert.issuer}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              {/* <div className="pt-2">
                <Link
                  href="/certifications"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[2px] font-sans text-[#f5ebe0] hover:text-white group border-b border-[#7a0c12] pb-1"
                >
                  <Award className="w-4 h-4 text-[#7a0c12]" />
                  <span>View All Certifications ({certificates.length})</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform text-[#7a0c12]" />
                </Link>
              </div> */}
            </div>
          )}
        </div>
      </div>
      </div>
    </section>
  );
}
