"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award } from "lucide-react";
import { certificates } from "@/data/certificates";

export function CertificationsSection() {
  const featuredCerts = certificates.slice(0, 4);

  return (
    <section id="certifications" className="py-24 sm:py-32 relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 border-t border-white/[0.06]">
      {/* Section Heading */}
      <div className="text-center mb-16 sm:mb-20">
        <h2 className="heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[2px] font-light text-[#f5ebe0] uppercase leading-none inline-flex items-center gap-3 sm:gap-5 justify-center flex-wrap">
          <span>my</span>
          <span className="cursive-text text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-[#f5ebe0] lowercase">
            certifications
          </span>
        </h2>
      </div>

      {/* Grid of Certificates - Reference Style */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {featuredCerts.map((cert) => (
          <a
            key={cert.id}
            href={cert.credentialUrl ?? "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl overflow-hidden bg-[#141414]/90 border border-white/[0.08] hover:border-white/25 hover:shadow-[0_15px_40px_rgba(0,0,0,0.6)] hover:-translate-y-1 transition-all duration-300 group flex flex-col"
          >
            {/* Top Certificate Image */}
            <div className="relative w-full aspect-[16/10] bg-white overflow-hidden">
              {cert.image ? (
                <Image
                  src={cert.image}
                  alt={cert.title}
                  fill
                  className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 400px"
                  unoptimized
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#1a1a1a]">
                  <Award className="w-10 h-10 text-[#7a0c12]" />
                </div>
              )}
            </div>

            {/* Bottom Title & Issuer */}
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-center text-left">
              <h3 className="font-sans text-base sm:text-lg font-medium text-[#f5ebe0] leading-snug group-hover:text-white transition-colors">
                {cert.title}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#f5ebe0]/55 mt-1.5">
                {cert.issuer}
              </p>
            </div>
          </a>
        ))}
      </div>

      {/* View All Certificates Action */}
      <div className="text-center pt-16">
        <Link
          href="/certifications"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 bg-white/[0.04] text-[#f5ebe0] hover:bg-white/[0.1] hover:border-white/40 transition-all text-xs sm:text-sm font-sans tracking-[2px] uppercase group"
        >
          <Award className="w-4 h-4 text-[#7a0c12]" />
          <span>View All Certifications ({certificates.length})</span>
          <ArrowRight className="w-4 h-4 text-[#7a0c12] group-hover:translate-x-1.5 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
