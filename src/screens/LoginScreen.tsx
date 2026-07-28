import React, { useState } from 'react';

interface LoginScreenProps {
  onSuccess: () => void;
  onBack: () => void;
}

export default function LoginScreen({
  onSuccess,
  onBack,
}: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // 現時点では仮ログイン
    onSuccess();
  };

  return (
    <div className="page-shell flex items-center justify-center px-4 py-6 sm:px-6 sm:py-8">
      <div className="w-full max-w-sm rounded-[28px] border border-zinc-200 bg-white p-6 shadow-sm">
        <button
          type="button"
          onClick={onBack}
          className="mb-5 text-xs font-semibold text-zinc-500 hover:text-zinc-800"
        >
          ← サークル一覧へ戻る
        </button>

        <h1 className="text-2xl font-bold text-hojicha-900">
          管理者ログイン
        </h1>

        <p className="mt-2 text-sm text-zinc-500">
          サークル管理者用の画面へログインします。
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-600">
              メールアドレス
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-hojicha-500 focus:ring-2 focus:ring-hojicha-100"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-600">
              パスワード
            </label>

            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="パスワード"
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-hojicha-500 focus:ring-2 focus:ring-hojicha-100"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-hojicha-900 py-3 text-sm font-semibold text-white transition hover:bg-hojicha-800"
          >
            ログイン
          </button>
        </form>

        <p className="mt-4 text-center text-[11px] text-zinc-400">
          現在は動作確認用の仮ログインです。
        </p>
      </div>
    </div>
  );
}