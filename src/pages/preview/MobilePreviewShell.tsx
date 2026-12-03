import React from 'react';
import { BpsLogoBadge } from '../../components';

interface MobilePreviewShellProps {
  topLabel: string;
  topAction: React.ReactNode;
  nodeId: string;
  nodeName: string;
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
  children: React.ReactNode;
}

export function MobilePreviewShell({
  topLabel,
  topAction,
  nodeId,
  nodeName,
  onOpenSearch,
  onOpenMobileMenu,
  children,
}: MobilePreviewShellProps) {
  return (
    <div className="min-h-screen bg-[#09252c] py-8 px-4 flex flex-col items-center">
      <div className="mb-4 flex items-center gap-3">
        <span className="font-fira text-[11px] text-[#facc15] font-bold">{topLabel}</span>
        {topAction}
      </div>

      {/* 390px Frame Container */}
      <div
        className="w-[390px] bg-[#f7f9f8] rounded-[20px] overflow-hidden shadow-2xl border-4 border-[#245866] flex flex-col"
        data-node-id={nodeId}
        data-name={nodeName}
      >
        {/* Mobile Header */}
        <div className="bg-[#0c343d] h-[56px] px-[16px] flex items-center justify-between">
          <BpsLogoBadge className="h-[34px] w-[68px]" />
          <div className="flex items-center gap-[8px]">
            <button
              onClick={onOpenSearch}
              className="bg-[#092830] border border-[#245866] h-[28px] px-[10px] rounded-[6px] font-fira font-bold text-[10px] text-[#facc15] cursor-pointer"
            >
              CARI
            </button>
            <button
              onClick={onOpenMobileMenu}
              className="bg-[#134f5c] border border-[#2b6b79] h-[28px] px-[12px] rounded-[6px] font-fira font-bold text-[10px] text-white cursor-pointer"
            >
              MENU =
            </button>
          </div>
        </div>

        {children}
      </div>
    </div>
  );
}
