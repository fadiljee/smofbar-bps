import React from 'react';
import { InflasiSlide } from '../../data/distribusiData';

export function InflasiSlideArtwork({ slide }: { slide: InflasiSlide }) {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#0B1D3A] via-[#143669] to-[#0D254A] flex flex-col justify-between p-5 text-white overflow-hidden select-none">
      {/* Top Badge Row */}
      <div className="flex items-center justify-between gap-2 border-b border-[#1E3A5F] pb-3">
        <span className="bg-[#0D254A] border border-[#facc15]/50 text-[#facc15] font-fira font-bold text-[10px] px-3 py-1 rounded-full">
          {slide.tag}
        </span>
        <span className="font-fira text-[10px] text-[#CBDDF5] bg-[#123261] px-2.5 py-1 rounded-full">
          {slide.period}
        </span>
      </div>

      {/* Center Content: Big Metric + Commodity Contributors */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center my-auto py-2">
        <div className="sm:col-span-5 bg-[#0D254A]/90 border border-[#2563EB] rounded-[12px] p-4 flex flex-col items-center justify-center text-center">
          <span className="font-fira text-[9.5px] text-[#93C5FD] r">
            INDIKATOR UTAMA
          </span>
          <div className="font-jakarta font-semibold text-[32px] text-[#facc15] tracking-tight my-0.5 tabular-nums">
            {slide.headlineValue}
          </div>
          <p className="font-jakarta text-[11px] text-[#CBDDF5] leading-snug">
            {slide.headlineLabel}
          </p>
        </div>

        <div className="sm:col-span-7 space-y-2">
          <h4 className="font-jakarta font-semibold text-[15px] text-[#F4F7FB] leading-snug">
            {slide.title}
          </h4>
          <div className="space-y-1.5">
            {slide.commodities.map((c) => (
              <div
                key={c.name}
                className="bg-[#0E2447]/80 border border-[#1E3A5F] rounded-[8px] px-3 py-1.5 flex items-center justify-between text-[12px]"
              >
                <span className="font-jakarta font-semibold text-[#E8F3FF]">{c.name}</span>
                <span
                  className={`font-fira font-bold text-[11px] px-2 py-0.5 rounded ${
                    c.trend === 'down'
                      ? 'bg-[#4ade80]/15 text-[#4ade80]'
                      : 'bg-[#facc15]/15 text-[#facc15]'
                  }`}
                >
                  {c.change}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Summary Scrim */}
      <div className="bg-[#0D254A]/90 border border-white/15 rounded-[9px] px-3.5 py-2.5 flex items-center justify-between gap-3">
        <p className="font-jakarta text-[11.5px] text-[#CBDDF5] line-clamp-1">{slide.summary}</p>
        <span className="font-fira text-[10px] text-[#4ade80] font-bold shrink-0">● LIVE BRS</span>
      </div>
    </div>
  );
}
