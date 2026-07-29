import React from 'react';
import { useCircleData } from '../context/CircleDataContext';
import { Users } from 'lucide-react';


export default function MembersScreen() {
  const { settings, members } = useCircleData();

  return (
    <div className="space-y-4">
      <section className="rounded-3xl bg-white border border-zinc-200 p-5 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Users className="w-5 h-5 text-hojicha-700" />
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-400">メンバー管理</p>
            <h2 className="text-lg font-semibold text-zinc-900">役員・部員リスト</h2>
          </div>
        </div>
        <p className="text-sm text-zinc-600">現在の登録人数は {settings.memberCount} 名です。主要メンバーを一覧で確認できます。</p>
      </section>

      <section className="grid gap-4">
        {members.map((member) => (
          <div key={member.id} className="rounded-3xl bg-white border border-zinc-200 p-5 shadow-sm flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-hojicha-900 text-white text-xl font-bold">{member.emoji}</div>
            <div className="min-w-0">
              <p className="text-base font-semibold text-zinc-900 truncate">{member.name}</p>
              <p className="text-sm text-zinc-500">{member.role}</p>
              <p className="mt-2 text-xs text-zinc-400">{member.department}</p>
            </div>
          </div>
        ))}
        <div className="rounded-3xl bg-zinc-50 border border-zinc-200 p-5 text-sm text-zinc-500 shadow-sm">
          + 他 {Math.max(settings.memberCount - members.length, 0)} 名のメンバーが登録されています。
        </div>
      </section>
    </div>
  );
}
