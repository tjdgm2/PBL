import React from 'react';
import { useCircleData } from '../context/CircleDataContext';
import { RotateCcw, Settings } from 'lucide-react';

export default function SettingsScreen() {
  const { settings, updateSettings, resetData } = useCircleData();

  return (
    <div className="stack-md">
      <section className="page-card">
        <div className="mb-4 flex items-center gap-3">
          <Settings className="w-5 h-5 text-hojicha-800" />
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-400">設定</p>
            <h2 className="text-lg font-semibold text-zinc-900">サークル基本情報の編集</h2>
          </div>
        </div>
        <p className="mb-4 text-sm text-zinc-600">ここで変更した情報は、ホーム画面や公開ページに反映されます。</p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="form-label">サークル名</label>
            <input value={settings.name} onChange={(e) => updateSettings({ ...settings, name: e.target.value })} className="form-input" />
          </div>
          <div>
            <label className="form-label">所属大学</label>
            <input value={settings.university} onChange={(e) => updateSettings({ ...settings, university: e.target.value })} className="form-input" />
          </div>
          <div>
            <label className="form-label">カテゴリ</label>
            <input value={settings.category} onChange={(e) => updateSettings({ ...settings, category: e.target.value })} className="form-input" />
          </div>
          <div>
            <label className="form-label">メンバー数</label>
            <input type="number" value={settings.memberCount} onChange={(e) => updateSettings({ ...settings, memberCount: Number(e.target.value) || 0 })} className="form-input" />
          </div>
          <div>
            <label className="form-label">アバター絵文字</label>
            <input value={settings.avatarEmoji} onChange={(e) => updateSettings({ ...settings, avatarEmoji: e.target.value })} className="form-input text-center" />
          </div>
          <div>
            <label className="form-label">設立年</label>
            <input type="number" value={settings.foundedYear} onChange={(e) => updateSettings({ ...settings, foundedYear: Number(e.target.value) || 2026 })} className="form-input" />
          </div>
          <div className="md:col-span-2">
            <label className="form-label">キャッチコピー</label>
            <textarea rows={2} value={settings.tagline} onChange={(e) => updateSettings({ ...settings, tagline: e.target.value })} className="form-input" />
          </div>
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
