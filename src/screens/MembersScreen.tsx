import React from 'react';
import { useCircleData } from '../context/CircleDataContext';
import { Users } from 'lucide-react';

const members = [
  { id: 'member-1', name: '田中 誠', role: '代表・機材統括', department: '工学部3年', emoji: '田' },
  { id: 'member-2', name: '山田 花子', role: '副代表・企画運営', department: '文学部3年', emoji: '山' },
  { id: 'member-3', name: '佐藤 健', role: '会計監事', department: '経済学部2年', emoji: '佐' },
  { id: 'member-4', name: '鈴木 彩音', role: '広報・SNS運用', department: '教養学部2年', emoji: '鈴' },
];

export default function MembersScreen() {
  const { settings } = useCircleData();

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
