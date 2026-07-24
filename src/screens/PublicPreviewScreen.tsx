import React, { useState } from 'react';
import CircleInfoView from '../components/CircleInfoView';
import PhoneSimulator from '../components/PhoneSimulator';
import { useCircleData } from '../context/CircleDataContext';

interface PublicPreviewScreenProps {
  onExit: () => void;
  onEditSettings: () => void;
}

export default function PublicPreviewScreen({ 
  onExit, 
  onEditSettings 
}: PublicPreviewScreenProps) {
  const { settings, events } = useCircleData();
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('mobile');

  return (
    <div className="min-h-screen bg-[#E8E8E5] py-6 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-4 flex flex-col gap-3 rounded-3xl bg-white/90 border border-zinc-200 px-4 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-zinc-900">公開プレビュー</p>
            <p className="text-xs text-zinc-500 mt-1">PC表示とスマホ表示を切り替えて、公開ページの見え方を確認できます。</p>
          </div>
          <div className="inline-flex rounded-full border border-zinc-200 bg-zinc-50 p-1">
            <button
              type="button"
              onClick={() => setPreviewMode('desktop')}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${previewMode === 'desktop' ? 'bg-[#15321B] text-white' : 'text-zinc-600 hover:text-zinc-900'}`}
            >
              PC表示
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode('mobile')}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${previewMode === 'mobile' ? 'bg-[#15321B] text-white' : 'text-zinc-600 hover:text-zinc-900'}`}
            >
              スマホ表示
            </button>
          </div>
        </div>

        {previewMode === 'mobile' ? (
          <PhoneSimulator>
            <CircleInfoView
              settings={settings}
              events={events}
              onBack={onExit}
              onEditSettings={onEditSettings}
              previewMode="mobile"
            />
          </PhoneSimulator>
        ) : (
          <div className="mx-auto w-full max-w-5xl rounded-[32px] border border-zinc-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.12)] overflow-hidden">
            <CircleInfoView
              settings={settings}
              events={events}
              onBack={onExit}
              onEditSettings={onEditSettings}
              previewMode="desktop"
            />
          </div>
        )}
      </div>
    </div>
  );
}

