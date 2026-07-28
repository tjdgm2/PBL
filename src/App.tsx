import React, { useState } from 'react';
import { CircleTab, CircleEventCategory, CircleTaskCategory, CircleEvent, TaskColor } from './models/circle';
import { CircleDataProvider, useCircleData } from './context/CircleDataContext';
import Sidebar from './components/Sidebar';
import DashboardScreen from './screens/DashboardScreen';
import EventsScreen from './screens/EventsScreen';
import TasksScreen from './screens/TasksScreen';
import SettingsScreen from './screens/SettingsScreen';
import MembersScreen from './screens/MembersScreen';
import PublicPreviewScreen from './screens/PublicPreviewScreen';
import { Menu, Eye, RotateCcw } from 'lucide-react';
import CircleListScreen from './screens/CircleListScreen';
import LoginScreen from './screens/LoginScreen';
import CircleRegisterScreen from './screens/CircleRegisterScreen';
import AccountScreen from './screens/AccountScreen';

function AppContent() {
  const { viewMode, setViewMode, hasRegisteredCircle, selectedEvent, setSelectedEvent, resetData, pendingUndoTaskId, undoTaskCompletion, tasks } = useCircleData();
  const [activeTab, setActiveTab] = useState<CircleTab>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

  const topLabelMap: Record<CircleTab, string> = {
    home: 'ホーム',
    events: 'イベント一覧',
    tasks: 'タスク一覧',
    settings: '設定・初期化',
    members: '部員一覧',
  };
if (viewMode === 'list') {
  return (
    <CircleListScreen
      onLogin={() => setViewMode('login')}
      onOpenCircle={() => setViewMode('public')}
    />
  );
}

if (viewMode === 'login') {
  return (
    <LoginScreen
      onSuccess={() => setViewMode(
        hasRegisteredCircle ? 'app' : 'register-circle'
      )
    }
      onBack={() => setViewMode('list')}
    />
  );
}
if (viewMode === 'register-circle') {
  return <CircleRegisterScreen/>;
}
if (viewMode === 'account') {
  return <AccountScreen />;
}
if (viewMode === 'public') {
  return (
    <PublicPreviewScreen
      onExit={() => setViewMode('list')}
      onEditSettings={() => {
        setViewMode('app');
        setActiveTab('settings');
      }}
    />
  );
}

  return (
    <div className="min-h-screen bg-[#F4F3F0] text-[#2F2E2A] flex overflow-x-hidden selection:bg-hojicha-200">
      <Sidebar
        activeTab={activeTab}
        onNavigate={(tab) => {
          setActiveTab(tab);
          setMobileMenuOpen(false);
        }}
        onPreview={() => setViewMode('public')}
        mobileMenuOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-30 bg-black/25 backdrop-blur-sm md:hidden"
        />
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-14 bg-white border-b border-zinc-200 flex items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-1 rounded-md text-zinc-500 hover:bg-zinc-100 md:hidden"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="text-[10px] text-zinc-500 flex items-center gap-2">
              <span className="font-semibold text-hojicha-900">Circla</span>
              <span>›</span>
              <span className="font-medium text-zinc-700">{topLabelMap[activeTab]}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('public')}
              className="inline-flex items-center gap-2 rounded-2xl bg-hojicha-50 px-3 py-1.5 text-[10px] font-semibold text-hojicha-900 border border-hojicha-200 transition hover:bg-hojicha-100"
            >
              <Eye className="w-4 h-4" /> 公開プレビュー
            </button>
            <button
              onClick={resetData}
              className="rounded-2xl border border-zinc-200 px-3 py-1.5 text-[10px] text-zinc-500 transition hover:bg-zinc-50"
              title="データをリセット"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-4 py-4 md:px-6">
          {pendingUndoTaskId && (
            <div className="mx-auto mb-4 flex max-w-7xl items-center justify-between gap-3 rounded-2xl border border-hojicha-200 bg-hojicha-50 px-4 py-3 text-sm text-hojicha-900 shadow-sm">
              <span>「{tasks.find((task) => task.id === pendingUndoTaskId)?.title || 'タスク'}」を完了にしました。5秒以内なら元に戻せます。</span>
              <button
                type="button"
                onClick={undoTaskCompletion}
                className="rounded-full bg-hojicha-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-hojicha-800"
              >
                元に戻す
              </button>
            </div>
          )}
          <div className="mx-auto w-full max-w-7xl">
            {activeTab === 'home' && (
              <DashboardScreen onOpenEventModal={() => setIsEventModalOpen(true)} onOpenTaskModal={() => setIsTaskModalOpen(true)} />
            )}
            {activeTab === 'events' && <EventsScreen onOpenEventModal={() => setIsEventModalOpen(true)} />}
            {activeTab === 'tasks' && <TasksScreen onOpenTaskModal={() => setIsTaskModalOpen(true)} />}
            {activeTab === 'settings' && <SettingsScreen />}
            {activeTab === 'members' && <MembersScreen />}
          </div>
        </main>
      </div>

      {isEventModalOpen && <EventModal onClose={() => setIsEventModalOpen(false)} />}
      {isTaskModalOpen && <TaskModal onClose={() => setIsTaskModalOpen(false)} />}
      {selectedEvent && <EventDetailModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />}
    </div>
  );
}

function EventModal({ onClose, event, mode = 'create' }: { onClose: () => void; event?: CircleEvent; mode?: 'create' | 'edit' }) {
  const { addEvent, updateEvent } = useCircleData();
  const [form, setForm] = useState<{
    title: string;
    date: string;
    startDate: string;
    endDate: string;
    time: string;
    location: string;
    category: CircleEventCategory;
    description: string;
    attendeesCount: number;
  }>({
    title: event?.title ?? '',
    date: event?.date ?? '2026-06-25',
    startDate: event?.startDate ?? event?.date ?? '2026-06-25',
    endDate: event?.endDate ?? event?.date ?? '2026-06-25',
    time: event?.time ?? '18:00',
    location: event?.location ?? '',
    category: event?.category ?? '練習',
    description: event?.description ?? '',
    attendeesCount: event?.attendeesCount ?? 0,
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    const payload = {
      title: form.title,
      date: form.startDate || form.date,
      startDate: form.startDate || form.date,
      endDate: form.endDate || form.startDate || form.date,
      time: form.time,
      location: form.location,
      category: form.category,
      description: form.description,
      attendeesCount: form.attendeesCount,
    };

    if (mode === 'edit' && event) {
      updateEvent(event.id, payload);
    } else {
      addEvent(payload);
    }

    onClose();
    setForm({ title: '', date: '2026-06-25', startDate: '2026-06-25', endDate: '2026-06-25', time: '18:00', location: '', category: '練習', description: '', attendeesCount: 0 });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl bg-white border border-zinc-200 shadow-2xl overflow-hidden">
        <div className="bg-hojicha-900 text-white px-5 py-4 flex items-center justify-between">
          <p className="text-sm font-semibold">{mode === 'edit' ? '予定を編集' : '新規予定を登録'}</p>
          <button onClick={onClose} className="p-1 rounded-md text-white/70 hover:text-white">×</button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1.5">イベント名 *</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="例: 新歓BBQ、定例会議"
              className="w-full rounded-3xl border border-zinc-200 px-4 py-3 text-sm text-zinc-900 outline-none focus:border-hojicha-500 focus:ring-2 focus:ring-hojicha-100"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-[10px] font-bold text-zinc-500 uppercase">
              開始日
              <input
                type="date"
                value={form.startDate}
                onChange={(e) => setForm({ ...form, startDate: e.target.value, date: e.target.value })}
                className="mt-1 w-full rounded-3xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-hojicha-500 focus:ring-2 focus:ring-hojicha-100"
                required
              />
            </label>
            <label className="block text-[10px] font-bold text-zinc-500 uppercase">
              終了日
              <input
                type="date"
                value={form.endDate}
                onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                className="mt-1 w-full rounded-3xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-hojicha-500 focus:ring-2 focus:ring-hojicha-100"
              />
            </label>
          </div>
          <label className="block text-[10px] font-bold text-zinc-500 uppercase">
            開始時間
            <input
              type="time"
              value={form.time}
              onChange={(e) => setForm({ ...form, time: e.target.value })}
              className="mt-1 w-full rounded-3xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-hojicha-500 focus:ring-2 focus:ring-hojicha-100"
              required
            />
          </label>
          <div>
            <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1.5">場所</label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="例: 学生会館 302"
              className="w-full rounded-3xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-hojicha-500 focus:ring-2 focus:ring-hojicha-100"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-[10px] font-bold text-zinc-500 uppercase">
              カテゴリ
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as CircleEventCategory })}
                className="mt-1 w-full rounded-3xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-hojicha-500 focus:ring-2 focus:ring-hojicha-100"
              >
                <option value="練習">練習</option>
                <option value="会議">会議</option>
                <option value="新歓">新歓</option>
                <option value="ライブ">ライブ</option>
                <option value="合宿">合宿</option>
                <option value="その他">その他</option>
              </select>
            </label>
            <label className="block text-[10px] font-bold text-zinc-500 uppercase">
              参加人数
              <input
                type="number"
                value={form.attendeesCount}
                onChange={(e) => setForm({ ...form, attendeesCount: Number(e.target.value) || 0 })}
                className="mt-1 w-full rounded-3xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-hojicha-500 focus:ring-2 focus:ring-hojicha-100"
              />
            </label>
          </div>
          <div>
            <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1.5">内容・備考</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="例: BBQの持ち物、集合場所など"
              className="w-full rounded-3xl border border-zinc-200 px-4 py-3 text-sm text-zinc-900 outline-none focus:border-hojicha-500 focus:ring-2 focus:ring-hojicha-100"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="rounded-3xl border border-zinc-200 px-5 py-3 text-sm text-zinc-600 transition hover:bg-zinc-50">
              キャンセル
            </button>
            <button type="submit" className="rounded-3xl bg-hojicha-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-hojicha-800">
              {mode === 'edit' ? '変更を保存' : '予定を追加'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function TaskModal({ onClose }: { onClose: () => void }) {
  const { addTask } = useCircleData();
  const [form, setForm] = useState<{
    title: string;
    dueDate: string;
    assignee: string;
    category: CircleTaskCategory;
    priority: 'low' | 'medium' | 'high';
    color: TaskColor;
  }>({
    title: '',
    dueDate: '2026-06-25',
    assignee: '',
    category: '広報',
    priority: 'medium',
    color: 'amber',
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    addTask(form);
    onClose();
    setForm({ title: '', dueDate: '2026-06-25', assignee: '', category: '広報', priority: 'medium', color: 'amber' });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl bg-white border border-zinc-200 shadow-2xl overflow-hidden">
        <div className="bg-hojicha-900 text-white px-5 py-4 flex items-center justify-between">
          <p className="text-sm font-semibold">タスクを追加</p>
          <button onClick={onClose} className="p-1 rounded-md text-white/70 hover:text-white">×</button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1.5">タスク名 *</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="例: ポスター印刷、教室予約"
              className="w-full rounded-3xl border border-zinc-200 px-4 py-3 text-sm text-zinc-900 outline-none focus:border-hojicha-500 focus:ring-2 focus:ring-hojicha-100"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-[10px] font-bold text-zinc-500 uppercase">
              担当者
              <input
                type="text"
                value={form.assignee}
                onChange={(e) => setForm({ ...form, assignee: e.target.value })}
                placeholder="例: 田中、広報係"
                className="mt-1 w-full rounded-3xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-hojicha-500 focus:ring-2 focus:ring-hojicha-100"
              />
            </label>
            <label className="block text-[10px] font-bold text-zinc-500 uppercase">
              期限日
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                className="mt-1 w-full rounded-3xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-hojicha-500 focus:ring-2 focus:ring-hojicha-100"
              />
            </label>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-[10px] font-bold text-zinc-500 uppercase">
              カテゴリ
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as CircleTaskCategory })}
                className="mt-1 w-full rounded-3xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-hojicha-500 focus:ring-2 focus:ring-hojicha-100"
              >
                <option value="広報">広報</option>
                <option value="会場">会場</option>
                <option value="会計">会計</option>
                <option value="機材">機材</option>
                <option value="企画">企画</option>
                <option value="その他">その他</option>
              </select>
            </label>
            <label className="block text-[10px] font-bold text-zinc-500 uppercase">
              優先度
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value as 'low' | 'medium' | 'high' })}
                className="mt-1 w-full rounded-3xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-hojicha-500 focus:ring-2 focus:ring-hojicha-100"
              >
                <option value="low">低</option>
                <option value="medium">中</option>
                <option value="high">高</option>
              </select>
            </label>
          </div>
          <div>
            <label className="mb-1 block text-[10px] font-bold text-zinc-500 uppercase">色</label>
            <div className="flex flex-wrap gap-2">
              {([
                { value: 'amber', label: 'アンバー', className: 'bg-amber-500' },
                { value: 'rose', label: 'ローズ', className: 'bg-rose-500' },
                { value: 'blue', label: 'ブルー', className: 'bg-sky-500' },
                { value: 'emerald', label: 'エメラルド', className: 'bg-emerald-500' },
                { value: 'violet', label: 'バイオレット', className: 'bg-violet-500' },
                { value: 'slate', label: 'スレート', className: 'bg-slate-500' },
              ] as const).map((color) => {
                const isSelected = form.color === color.value;
                return (
                  <button
                    key={color.value}
                    type="button"
                    onClick={() => setForm({ ...form, color: color.value })}
                    className={`flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold transition ${isSelected ? 'border-zinc-900 bg-zinc-900 text-white' : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'}`}
                  >
                    <span className={`h-3.5 w-3.5 rounded-full ${color.className}`} />
                    {color.label}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="rounded-3xl border border-zinc-200 px-5 py-3 text-sm text-zinc-600 transition hover:bg-zinc-50">
              キャンセル
            </button>
            <button type="submit" className="rounded-3xl bg-hojicha-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-hojicha-800">
              タスクを追加
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function EventDetailModal({ event, onClose }: { event: CircleEvent; onClose: () => void }) {
  const { deleteEvent, setSelectedEvent } = useCircleData();
  const [isEditing, setIsEditing] = useState(false);

  if (isEditing) {
    return <EventModal event={event} mode="edit" onClose={() => { setIsEditing(false); onClose(); }} />;
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl bg-white border border-zinc-200 shadow-2xl overflow-hidden">
        <div className="bg-hojicha-900 text-white px-5 py-4 flex items-center justify-between">
          <p className="text-sm font-semibold">イベント詳細</p>
          <button onClick={onClose} className="p-1 rounded-md text-white/70 hover:text-white">×</button>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <div className="text-[10px] font-semibold text-hojicha-900 uppercase tracking-[0.28em] mb-2">{event.category}</div>
            <h3 className="text-xl font-semibold text-zinc-900">{event.title}</h3>
            <p className="text-sm text-zinc-500 mt-1">#{event.id}</p>
          </div>
          <div className="space-y-3 text-sm text-zinc-600">
            <p>日時: {event.date.replace(/2026-/, '').replace(/-/g, '/')} {event.time}</p>
            <p>場所: {event.location || '未定'}</p>
            <p>参加予定人数: {event.attendeesCount ?? 0} 名</p>
            {event.description && <p className="rounded-3xl bg-zinc-50 p-4 border border-zinc-100">{event.description}</p>}
          </div>
          <div className="flex justify-between gap-3 pt-2">
            <button onClick={() => { deleteEvent(event.id); onClose(); }} className="rounded-3xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50">
              削除する
            </button>
            <div className="flex gap-2">
              <button onClick={() => setIsEditing(true)} className="rounded-3xl border border-zinc-200 px-5 py-3 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50">
                編集する
              </button>
              <button onClick={onClose} className="rounded-3xl bg-hojicha-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-hojicha-800">
                閉じる
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <CircleDataProvider>
      <AppContent />
    </CircleDataProvider>
  );
}
