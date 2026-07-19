import React from 'react';

interface PhoneSimulatorProps {
  children: React.ReactNode;
  title?: string;
}

export default function PhoneSimulator({ children, title = 'iPhone Preview' }: PhoneSimulatorProps) {
  return (
    <div className="min-h-screen bg-[#E8E8E5] flex items-center justify-center py-8 px-4">
      <div
        className="relative w-full max-w-[392px] rounded-[58px] border border-zinc-200 bg-[#111827] shadow-[0_28px_70px_rgba(15,23,42,0.18)] overflow-hidden"
        style={{ aspectRatio: '393 / 852', maxHeight: '880px' }}
      >
        <div className="absolute inset-x-0 top-3 flex justify-center pointer-events-none">
          <div className="w-24 h-8 rounded-full bg-black/20 border border-black/10" />
        </div>
        <div className="absolute inset-x-0 top-0 h-16 flex items-end justify-center pb-2">
          <div className="w-16 h-2 rounded-full bg-zinc-500/25" />
        </div>

        <div className="pt-16 pb-4 h-full">
          <div className="mx-3 rounded-[36px] bg-white overflow-hidden shadow-[inset_0_0_0_1px_rgba(15,23,42,0.05)] h-full">
            <div className="h-full overflow-y-auto bg-[#F7F7F5]">
              {children}
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-3 flex justify-center">
          <div className="w-12 h-12 rounded-full bg-white/10 border border-white/15 shadow-[0_0_0_1px_rgba(255,255,255,0.1)]"></div>
        </div>
      </div>
    </div>
  );
}
