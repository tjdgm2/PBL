import React from 'react';
import { useCircleData } from '../context/CircleDataContext';

interface CircleListScreenProps {
  onLogin: () => void;
  onOpenCircle: () => void;
}

export default function CircleListScreen({
  onLogin,
  onOpenCircle,
}: CircleListScreenProps) {
  const { settings } = useCircleData();

  return (
    <div className="min-h-screen bg-[#F4F3F0] text-zinc-900">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div>
            <h1 className="text-xl font-bold text-hojicha-900">
              Circla
            </h1>
            <p className="text-xs text-zinc-500">
              あなたにぴったりのサークルを探そう
            </p>
          </div>

          <button
            type="button"
            onClick={onLogin}
            className="rounded-2xl bg-hojicha-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-hojicha-800"
          >
            管理者ログイン
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10">
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-hojicha-700">
            CIRCLE SEARCH
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            サークルを見つける
          </h2>

          <p className="mt-2 text-sm text-zinc-500">
            活動内容やイベント情報を確認できます。
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <article className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
            <div className="flex h-40 items-center justify-center bg-hojicha-900">
              {settings.avatarImage ? (
                <img
                  src={settings.avatarImage}
                  alt={settings.name || 'サークル画像'}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-5xl">
                  {settings.avatarEmoji || '🌿'}
                </span>
              )}
            </div>

            <div className="p-5">
              <p className="text-xs font-semibold text-hojicha-700">
                {settings.university || '大学名未設定'}
              </p>
<div className="mt-1 flex items-center gap-2">
              <h3 className="mt-1 text-lg font-bold">
                {settings.name || 'サークル名未設定'}
              </h3>
              {settings.isOfficial && (
                <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 pe-2 py-0.5 text-[10px] font-semibold text-blue-700 ring-1 ring-inset ring-blue-200">
                  ✓ 公認
                </span>
              )}
            </div>


              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-500">
                {settings.tagline || 'サークルの紹介文が表示されます。'}
              </p>

              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="rounded-full bg-hojicha-50 px-3 py-1 text-xs font-medium text-hojicha-800">
                  {settings.category || 'カテゴリ未設定'}
                </span>

                <button
                  type="button"
                  onClick={onOpenCircle}
                  className="text-sm font-semibold text-hojicha-900 hover:underline"
                >
                  詳細を見る →
                </button>
              </div>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
}