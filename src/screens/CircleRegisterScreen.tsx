import React, { useState } from 'react';
import { useCircleData } from '../context/CircleDataContext';
import type { CircleSettings } from '../models/circle';

export default function CircleRegisterScreen() {
  const {
    updateSettings,
    setViewMode,
  } = useCircleData();

  const [form, setForm] = useState<CircleSettings>({
    name: '',
    university: '',
    category: '',
    memberCount: 0,
    avatarEmoji: '🌿',
    avatarImage: '',
    tagline: '',
    foundedYear: new Date().getFullYear(),
    isOfficial: false,
  });

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    console.log("handleSubmitがよばれた");

    if (!form.name.trim() || !form.university.trim()) {
      window.alert(
        'サークル名と大学名を入力してください。'
      );
      return;
    }

    updateSettings({
        ...form,
        name: form.name.trim(),
        university: form.university.trim(),
        category: form.category.trim(),
        tagline: form.tagline.trim(),
    });

    window.localStorage.setItem(
        'circla_circle_registered',
        'true'
    );


    setViewMode('app');

};

  return (
    <div className="page-shell px-4 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto w-full max-w-xl rounded-[28px] border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-hojicha-700">
          CIRCLE REGISTRATION
        </p>

        <h1 className="mt-2 text-2xl font-bold text-hojicha-900">
          サークル情報を登録
        </h1>

        <p className="mt-2 text-sm text-zinc-500">
          最初に、管理するサークルの基本情報を入力してください。
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-600">
              サークル名 *
            </label>
            <input
              required
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-hojicha-500"
              placeholder="例：軽音楽部"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-600">
              大学名 *
            </label>
            <input
              required
              value={form.university}
              onChange={(e) =>
                setForm({ ...form, university: e.target.value })
              }
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-hojicha-500"
              placeholder="例：○○大学"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-600">
              カテゴリ
            </label>
            <input
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-hojicha-500"
              placeholder="例：音楽・スポーツ・文化"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-600">
              紹介文
            </label>
            <textarea
              rows={4}
              value={form.tagline}
              onChange={(e) =>
                setForm({ ...form, tagline: e.target.value })
              }
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-hojicha-500"
              placeholder="活動内容や雰囲気を入力してください"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-600">
                メンバー数
              </label>
              <input
                type="number"
                min={0}
                value={form.memberCount}
                onChange={(e) =>
                  setForm({
                    ...form,
                    memberCount: Number(e.target.value) || 0,
                  })
                }
                className="w-full rounded-2xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-hojicha-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-600">
                アイコン
              </label>
              <input
                value={form.avatarEmoji}
                onChange={(e) =>
                  setForm({ ...form, avatarEmoji: e.target.value })
                }
                className="w-full rounded-2xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-hojicha-500"
                placeholder="🌿"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-hojicha-900 py-3.5 text-sm font-semibold text-white"
        >
            
            登録して管理画面へ
          </button>
        </form>
      </div>
    </div>
  );
}
