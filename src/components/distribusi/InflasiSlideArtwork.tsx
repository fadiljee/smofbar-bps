import React from 'react';
import { InflasiSlide } from '../../data/distribusiData';

export function InflasiSlideArtwork({ slide }: { slide: InflasiSlide }) {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#0c343d] via-[#103e4a] to-[#09252c] flex flex-col justify-between p-5 text-white overflow-hidden select-none">
      {/* Top Badge Row */}
      <div className="flex items-center justify-between gap-2 border-b border-[#245866] pb-3">
        <span className="bg-[#09252c] border border-[#facc15]/50 text-[#facc15] font-fira font-bold text-[10px] px-3 py-1 rounded-full">
          {slide.tag}
        </span>
        <span className="font-fira text-[10px] text-[#c2d8dc] bg-[#134f5c] px-2.5 py-1 rounded-full">
          {slide.period}
        </span>
      </div>

      {/* Center Content: Big Metric + Commodity Contributors */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center my-auto py-2">
        <div className="sm:col-span-5 bg-[#09252c]/90 border border-[#2b6b79] rounded-[12px] p-4 flex flex-col items-center justify-center text-center">
          <span className="font-fira text-[9.5px] text-[#9ec0c7] uppercase tracking-wider">
            INDIKATOR UTAMA
          </span>
          <div className="font-jakarta font-extrabold text-[32px] text-[#facc15] tracking-tight my-0.5 tabular-nums">
            {slide.headlineValue}
          </div>
          <p className="font-jakarta text-[11px] text-[#c2d8dc] leading-snug">
            {slide.headlineLabel}
          </p>
        </div>

        <div className="sm:col-span-7 space-y-2">
          <h4 className="font-jakarta font-extrabold text-[15px] text-[#f8faf9] leading-snug">
            {slide.title}
          </h4>
          <div className="space-y-1.5">
            {slide.commodities.map((c) => (
              <div
                key={c.name}
                className="bg-[#092830]/80 border border-[#245866] rounded-[8px] px-3 py-1.5 flex items-center justify-between text-[12px]"
              >
                <span className="font-jakarta font-semibold text-[#e2eff2]">{c.name}</span>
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
      <div className="bg-[#09252c]/90 border border-white/15 rounded-[9px] px-3.5 py-2.5 flex items-center justify-between gap-3">
        <p className="font-jakarta text-[11.5px] text-[#c2d8dc] line-clamp-1">{slide.summary}</p>
        <span className="font-fira text-[10px] text-[#4ade80] font-bold shrink-0">● LIVE BRS</span>
      </div>
    </div>
  );
}
