import React from 'react';
import { useCircleData } from '../context/CircleDataContext';
import { RotateCcw, Settings } from 'lucide-react';

export default function SettingsScreen() {
  const { settings, updateSettings, resetData } = useCircleData();

  return (
    <div className="space-y-4">
      <section className="rounded-3xl bg-white border border-zinc-200 p-5 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Settings className="w-5 h-5 text-hojicha-800" />
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-400">設定</p>
            <h2 className="text-lg font-semibold text-zinc-900">サークル基本情報の編集</h2>
          </div>
        </div>
        <p className="text-sm text-zinc-600 mb-4">ここで変更した情報は、ホーム画面や公開ページに反映されます。</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="text-[10px] font-semibold text-zinc-500">サークル名</label>
          <input value={settings.name} onChange={(e) => updateSettings({ ...settings, name: e.target.value })} className="rounded-3xl border border-zinc-200 px-4 py-3 text-sm text-zinc-900 outline-none focus:border-hojicha-500 focus:ring-2 focus:ring-hojicha-100" />
          <label className="text-[10px] font-semibold text-zinc-500">所属大学</label>
          <input value={settings.university} onChange={(e) => updateSettings({ ...settings, university: e.target.value })} className="rounded-3xl border border-zinc-200 px-4 py-3 text-sm text-zinc-900 outline-none focus:border-hojicha-500 focus:ring-2 focus:ring-hojicha-100" />
          <label className="text-[10px] font-semibold text-zinc-500">カテゴリ</label>
          <input value={settings.category} onChange={(e) => updateSettings({ ...settings, category: e.target.value })} className="rounded-3xl border border-zinc-200 px-4 py-3 text-sm text-zinc-900 outline-none focus:border-hojicha-500 focus:ring-2 focus:ring-hojicha-100" />
          <label className="text-[10px] font-semibold text-zinc-500">メンバー数</label>
          <input type="number" value={settings.memberCount} onChange={(e) => updateSettings({ ...settings, memberCount: Number(e.target.value) || 0 })} className="rounded-3xl border border-zinc-200 px-4 py-3 text-sm text-zinc-900 outline-none focus:border-hojicha-500 focus:ring-2 focus:ring-hojicha-100" />
          <label className="text-[10px] font-semibold text-zinc-500">アイコン絵文字</label>
          <input value={settings.avatarEmoji} onChange={(e) => updateSettings({ ...settings, avatarEmoji: e.target.value })} className="rounded-3xl border border-zinc-200 px-4 py-3 text-sm text-center outline-none focus:border-hojicha-500 focus:ring-2 focus:ring-hojicha-100" />
          <label className="text-[10px] font-semibold text-zinc-500">設立年</label>
          <input type="number" value={settings.foundedYear} onChange={(e) => updateSettings({ ...settings, foundedYear: Number(e.target.value) || 2026 })} className="rounded-3xl border border-zinc-200 px-4 py-3 text-sm text-zinc-900 outline-none focus:border-hojicha-500 focus:ring-2 focus:ring-hojicha-100" />
          <label className="text-[10px] font-semibold text-zinc-500 md:col-span-2">キャッチコピー</label>
          <textarea rows={2} value={settings.tagline} onChange={(e) => updateSettings({ ...settings, tagline: e.target.value })} className="md:col-span-2 rounded-3xl border border-zinc-200 px-4 py-3 text-sm text-zinc-900 outline-none focus:border-hojicha-500 focus:ring-2 focus:ring-hojicha-100" />
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-zinc-500">入力内容は自動保存されます。</p>
          <button onClick={resetData} className="inline-flex items-center gap-2 rounded-2xl bg-red-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-700">
            <RotateCcw className="w-4 h-4" /> データをリセット
          </button>
        </div>
      </section>
    </div>
  );
}
