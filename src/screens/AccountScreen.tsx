import { useState } from 'react';
import { useCircleData } from '../context/CircleDataContext';

export default function AccountScreen() {
  const { setViewMode } = useCircleData();

  const savedAccount = window.localStorage.getItem('circla_account');
  
  const initialAccount = savedAccount
    ? JSON.parse(savedAccount)
    : {
        name: '田中 誠',
        email: 'tanaka@example.com',
        role: '代表',
    };

  const [name, setName] = useState(initialAccount.name);
  const [email, setEmail] = useState(initialAccount.email);
  const [role, setRole] = useState(initialAccount.role);

  return (
    <div className="page-shell px-4 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-2xl rounded-[28px] border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
        <button
          type="button"
          onClick={() => setViewMode('app')}
          className="mb-8 text-sm font-semibold text-zinc-500 hover:text-zinc-900"
        >
          ← 管理画面に戻る
        </button>

        <p className="text-xs font-semibold tracking-[0.2em] text-hojicha-700">
          ACCOUNT
        </p>

        <h1 className="mt-2 text-3xl font-bold text-zinc-900">
          アカウント管理
        </h1>

        <p className="mt-2 text-sm text-zinc-500">
          管理者のプロフィール情報を確認・編集できます。
        </p>

        <div className="mt-8 space-y-5">
          <div>
            <label className="mb-1 block text-sm font-semibold text-zinc-700">
              名前
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none focus:border-hojicha-700"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-zinc-700">
              メールアドレス
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none focus:border-hojicha-700"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-zinc-700">
              役職
            </label>
            <input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none focus:border-hojicha-700"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              window.localStorage.setItem(
                'circla_account',
                JSON.stringify({ name, email, role })
              );

              window.alert('アカウント情報を保存しました。');
            }}
            className="w-full rounded-2xl bg-hojicha-900 py-3.5 font-semibold text-white"
          >
            変更を保存
          </button>

          <button
            type="button"
            onClick={() => {
              window.localStorage.removeItem(
                'circla_circle_registered'
              );
              setViewMode('login');
            }}
            className="w-full rounded-2xl border border-red-200 py-3.5 font-semibold text-red-600"
          >
            ログアウト
          </button>
        </div>
      </div>
    </div>
  );
}