import React from 'react';
import { CircleTab } from '../models/circle';
import { Home, Calendar, CheckSquare, Users, Settings, Eye, X } from 'lucide-react';
import { useCircleData } from '../context/CircleDataContext';

interface SidebarProps {
  activeTab: CircleTab;
  onNavigate: (tab: CircleTab) => void;
  onPreview: () => void;
  mobileMenuOpen: boolean;
  onClose: () => void;
}

const navItems: Array<{ key: CircleTab; label: string; icon: React.ComponentType<any>; badge?: string }> = [
  { key: 'home', label: 'ホーム', icon: Home },
  { key: 'events', label: 'イベント一覧', icon: Calendar },
  { key: 'tasks', label: 'タスク一覧', icon: CheckSquare },
  { key: 'settings', label: '設定・初期化', icon: Settings },
  { key: 'members', label: '部員一覧', icon: Users },
];

export default function Sidebar({ 
  activeTab, 
  onNavigate, 
  onPreview, 
  mobileMenuOpen, 
  onClose,
}: SidebarProps) {

  const { setViewMode } = useCircleData();

  const savedAccount = window.localStorage.getItem('circla_account');

  const account = savedAccount
    ? JSON.parse(savedAccount)
    : {
        name: '田中 誠',
        role: '代表',
      };
  
  return (
    <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#112415] border-r border-[#09150B] text-zinc-100 transition-transform duration-300 md:translate-x-0 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:static md:translate-x-0`}>
      <div className="h-full flex flex-col">
        <div className="p-4 border-b border-[#1A3320]">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-hojicha-500 rounded-xl flex items-center justify-center shadow-xs shrink-0">
                <span className="text-[#112415] text-sm font-bold">茶</span>
              </div>
              <div>
                <div className="text-xs font-bold text-white tracking-wider">Circla</div>
                <div className="text-[9px] text-[#A2C7AA] uppercase tracking-[0.2em]">運営 MVP</div>
              </div>
            </div>
            <button onClick={onClose} className="md:hidden p-1 rounded-md text-zinc-400 hover:text-white hover:bg-white/10">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-4 p-3 bg-[#1A3821] rounded-2xl border border-[#244D2E]">
            <div className="text-[8px] text-[#A2C7AA]/80 uppercase tracking-[0.24em] mb-2">サークル情報</div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-3xl bg-hojicha-700 flex items-center justify-center text-xl shadow-inner select-none">茶</div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-white truncate">Circla</p>
                <p className="text-[9px] text-[#A2C7AA] truncate">管理画面</p>
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-1">
          <div className="text-[8px] font-mono uppercase tracking-[0.24em] text-[#A2C7AA]/60 px-3 mb-2">ナビゲーション</div>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                onClick={() => onNavigate(item.key)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-2xl text-[11px] font-medium text-left transition-all ${activeTab === item.key ? 'bg-hojicha-700 text-white' : 'text-zinc-300 hover:bg-white/5 hover:text-white'}`}
              >
                <Icon className="w-4 h-4 text-hojicha-200 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}

          <button
            onClick={onPreview}
            className="mt-4 w-full flex items-center gap-3 px-3 py-2 rounded-2xl border border-dashed border-[#244D2E] bg-white/5 text-hojicha-100 text-[11px] font-semibold hover:bg-white/10 transition-all"
          >
            <Eye className="w-4 h-4 text-hojicha-400" />
            <span>公開プレビュー</span>
          </button>
        </nav>

      <button
        type="button"
        onClick={ () => setViewMode('account')}
        className="flex w-full items-center gap-3 rounded-2xl p-3 text-left transition hover:bg-white/10"
      >
        <div className="flex h-12,w-12 items-center justify-center rounded-full bg-white/10 text-xl font-bold">
          {account.name?.charAt(0) || '管'}
        </div>
        
        <div>
          <p className="font-semibold text-white">
            {account.name}
          </p>
          <p className="text-sm text-white/60">
            {account.role}
          </p>
        </div>
        </button>
      </div>
    </aside>
  );
}
