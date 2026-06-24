import React, { useState, useEffect } from 'react';
import { CircleEvent, CircleTask, CircleSettings } from './types';
import { 
  DEFAULT_EVENTS, 
  DEFAULT_TASKS, 
  DEFAULT_CIRCLE_SETTINGS 
} from './data/defaultData';
import CircleInfoView from './components/CircleInfoView';
import FeedbackPanel from './components/FeedbackPanel';
import { 
  Home, 
  Calendar, 
  CheckSquare, 
  Users, 
  Settings, 
  Plus, 
  ChevronRight, 
  Trash2, 
  Edit, 
  Eye, 
  PlusCircle, 
  CheckCircle, 
  RotateCcw, 
  Menu, 
  X,
  Clock,
  MapPin,
  Sparkles,
  Info,
  CalendarDays,
  CheckSquare2,
  Bookmark,
  ChevronDown,
  UserCheck
} from 'lucide-react';

export default function App() {
  // --- Core State (Persisted in LocalStorage) ---
  const [settings, setSettings] = useState<CircleSettings>(() => {
    const saved = localStorage.getItem('hojicha_settings');
    return saved ? JSON.parse(saved) : DEFAULT_CIRCLE_SETTINGS;
  });

  const [events, setEvents] = useState<CircleEvent[]>(() => {
    const saved = localStorage.getItem('hojicha_events');
    return saved ? JSON.parse(saved) : DEFAULT_EVENTS;
  });

  const [tasks, setTasks] = useState<CircleTask[]>(() => {
    const saved = localStorage.getItem('hojicha_tasks');
    return saved ? JSON.parse(saved) : DEFAULT_TASKS;
  });

  const [activeTab, setActiveTab] = useState<'home' | 'events' | 'tasks' | 'settings' | 'members'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // --- Modal / Dialogue States ---
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CircleEvent | null>(null);

  // --- Form States ---
  // New Event Form State
  const [newEvent, setNewEvent] = useState<Omit<CircleEvent, 'id'>>({
    title: '',
    date: '2026-06-25',
    time: '18:00',
    location: '',
    category: '練習',
    description: '',
    attendeesCount: 0
  });

  // New Task Form State
  const [newTask, setNewTask] = useState<Omit<CircleTask, 'id' | 'completed'>>({
    title: '',
    dueDate: '2026-06-25',
    assignee: '',
    category: '広報',
    priority: 'medium'
  });

  // --- Sync State to LocalStorage ---
  useEffect(() => {
    localStorage.setItem('hojicha_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('hojicha_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('hojicha_tasks', JSON.stringify(tasks));
  }, [tasks]);

  // --- Helper Date Simulation ---
  const simulationDateStr = '2026-06-23'; // Matches metadata year 2026
  const simulationDate = new Date(simulationDateStr);

  const formattedDate = simulationDate.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'short'
  });

  // Calculate days until next event (or show nearest event info)
  const sortedUpcomingEvents = [...events]
    .filter(e => new Date(e.date) >= simulationDate)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const nextEvent = sortedUpcomingEvents[0];
  const daysUntilNextEvent = nextEvent
    ? Math.ceil((new Date(nextEvent.date).getTime() - simulationDate.getTime()) / (1000 * 60 * 60 * 24))
    : null;

  // --- Task Operations ---
  const toggleTaskCompletion = (taskId: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t));
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;

    const taskWithId: CircleTask = {
      ...newTask,
      id: `task-${Date.now()}`,
      completed: false
    };

    setTasks(prev => [taskWithId, ...prev]);
    setIsTaskModalOpen(false);
    // Reset form
    setNewTask({
      title: '',
      dueDate: '2026-06-25',
      assignee: '',
      category: '広報',
      priority: 'medium'
    });
  };

  const handleDeleteTask = (taskId: string) => {
    if (window.confirm('このタスクを削除しますか？')) {
      setTasks(prev => prev.filter(t => t.id !== taskId));
    }
  };

  // --- Event Operations ---
  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvent.title.trim()) return;

    const eventWithId: CircleEvent = {
      ...newEvent,
      id: `event-${Date.now()}`
    };

    setEvents(prev => [...prev, eventWithId].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
    setIsEventModalOpen(false);
    // Reset form
    setNewEvent({
      title: '',
      date: '2026-06-25',
      time: '18:00',
      location: '',
      category: '練習',
      description: '',
      attendeesCount: 0
    });
  };

  const handleDeleteEvent = (eventId: string) => {
    if (window.confirm('このイベントを削除しますか？')) {
      setEvents(prev => prev.filter(e => e.id !== eventId));
      if (selectedEvent?.id === eventId) {
        setSelectedEvent(null);
      }
    }
  };

  // --- Reset to Defaults ---
  const handleResetData = () => {
    if (window.confirm('全てのデータを初期状態にリセットしますか？ (追加した内容やテスター評価ログは消去されます)')) {
      localStorage.removeItem('hojicha_settings');
      localStorage.removeItem('hojicha_events');
      localStorage.removeItem('hojicha_tasks');
      localStorage.removeItem('hojicha_user_feedbacks');
      setSettings(DEFAULT_CIRCLE_SETTINGS);
      setEvents(DEFAULT_EVENTS);
      setTasks(DEFAULT_TASKS);
      window.location.reload();
    }
  };

  // Switch to specific tab, closing mobile menu if open
  const navigateToTab = (tab: typeof activeTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  // --- Compute Basic Stats ---
  const uncompletedTasks = tasks.filter(t => !t.completed);
  const completedTasksCount = tasks.filter(t => t.completed).length;
  const completionPercentage = tasks.length > 0 ? Math.round((completedTasksCount / tasks.length) * 100) : 0;

  // --- Render Recruitment Page Preview (Snippet 1 Mode) ---
  const [viewMode, setViewMode] = useState<'app' | 'public'>('app');

  if (viewMode === 'public') {
    return (
      <CircleInfoView 
        settings={settings} 
        events={events} 
        onBack={() => setViewMode('app')}
        onEditSettings={() => {
          setViewMode('app');
          setActiveTab('settings');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F3F0] text-[#2F2E2A] flex flex-col md:flex-row relative selection:bg-hojicha-200">
      
      {/* --- Sidebar (High-Density Dark Moss, fixed on Desktop, floating drawer on Mobile) --- */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-56 bg-[#112415] border-r border-[#09150B] flex flex-col transition-transform duration-300 md:translate-x-0
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        md:sticky md:h-screen text-zinc-100 shrink-0
      `}>
        {/* Sidebar Header */}
        <div className="p-4 border-b border-[#1A3320]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-hojicha-500 rounded-lg flex items-center justify-center shadow-xs shrink-0">
                <span className="text-[#112415] text-xs font-bold">茶</span>
              </div>
              <div>
                <span className="font-bold text-white text-xs tracking-wider block">ほうじ茶</span>
                <span className="text-[9px] text-[#A2C7AA] font-mono tracking-tight">サークル運営 MVP v1.1</span>
              </div>
            </div>
            
            {/* Close button for mobile menu */}
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="p-1 rounded-md text-zinc-400 hover:text-white hover:bg-white/10 md:hidden cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Circle Selector Card */}
          <div className="mt-4 p-3 bg-[#1A3821] rounded-lg border border-[#244D2E] relative group">
            <div className="text-[8px] text-[#A2C7AA]/70 font-mono tracking-wider uppercase mb-1">サークル情報</div>
            <div className="flex items-center gap-2">
              <span className="text-lg shrink-0 select-none">{settings.avatarEmoji}</span>
              <div className="overflow-hidden">
                <div className="font-bold text-[11px] text-white truncate">{settings.name}</div>
                <div className="text-[9px] text-[#A2C7AA] truncate font-light">{settings.university}</div>
              </div>
            </div>
            <button 
              onClick={() => navigateToTab('settings')}
              className="absolute top-1.5 right-1.5 p-0.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded transition-all cursor-pointer"
              title="サークル基本情報の編集"
            >
              <Edit className="w-2.5 h-2.5" />
            </button>
          </div>
        </div>

        {/* Sidebar Navigation */}
        <nav className="p-3 flex-1 flex flex-col gap-1 overflow-y-auto">
          <div className="text-[8px] font-mono font-bold text-[#A2C7AA]/50 tracking-wider uppercase px-2.5 mb-1">メニュー</div>

          <button
            onClick={() => navigateToTab('home')}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-[11px] font-medium transition-all text-left cursor-pointer ${
              activeTab === 'home' 
                ? 'bg-hojicha-700 text-white font-semibold' 
                : 'text-zinc-300 hover:bg-white/5 hover:text-white'
            }`}
          >
            <Home className="w-3.5 h-3.5 text-hojicha-200" />
            <span>ホーム</span>
          </button>

          <button
            onClick={() => navigateToTab('events')}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-[11px] font-medium transition-all text-left cursor-pointer ${
              activeTab === 'events' 
                ? 'bg-hojicha-700 text-white font-semibold' 
                : 'text-zinc-300 hover:bg-white/5 hover:text-white'
            }`}
          >
            <Calendar className="w-3.5 h-3.5 text-hojicha-200" />
            <div className="flex-1 flex justify-between items-center">
              <span>イベント一覧</span>
              <span className="text-[9px] font-mono bg-[#1A3821] text-hojicha-200 px-1.5 py-0.2 rounded-full font-bold">
                {events.length}
              </span>
            </div>
          </button>

          <button
            onClick={() => navigateToTab('tasks')}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-[11px] font-medium transition-all text-left cursor-pointer ${
              activeTab === 'tasks' 
                ? 'bg-hojicha-700 text-white font-semibold' 
                : 'text-zinc-300 hover:bg-white/5 hover:text-white'
            }`}
          >
            <CheckSquare className="w-3.5 h-3.5 text-hojicha-200" />
            <div className="flex-1 flex justify-between items-center">
              <span>タスク一覧</span>
              <span className="text-[9px] font-mono bg-[#1A3821] text-hojicha-200 px-1.5 py-0.2 rounded-full font-bold">
                {uncompletedTasks.length}
              </span>
            </div>
          </button>

          <button
            onClick={() => setViewMode('public')}
            className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-[11px] font-medium text-hojicha-100 hover:bg-white/5 hover:text-white text-left transition-all cursor-pointer border border-dashed border-[#244D2E] bg-white/5 mt-1"
          >
            <Eye className="w-3.5 h-3.5 text-hojicha-500 animate-pulse" />
            <span className="font-semibold">公開ページプレビュー</span>
          </button>

          <div className="text-[8px] font-mono font-bold text-[#A2C7AA]/50 tracking-wider uppercase px-2.5 mt-4 mb-1">サークル設定</div>

          <button
            onClick={() => navigateToTab('settings')}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-[11px] font-medium transition-all text-left cursor-pointer ${
              activeTab === 'settings' 
                ? 'bg-hojicha-700 text-white font-semibold' 
                : 'text-zinc-300 hover:bg-white/5 hover:text-white'
            }`}
          >
            <Settings className="w-3.5 h-3.5 text-hojicha-200" />
            <span>基本設定・データ</span>
          </button>

          <button
            onClick={() => navigateToTab('members')}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-[11px] font-medium transition-all text-left cursor-pointer ${
              activeTab === 'members' 
                ? 'bg-hojicha-700 text-white font-semibold' 
                : 'text-zinc-300 hover:bg-white/5 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5 text-hojicha-200" />
            <span>部員・役割一覧</span>
          </button>
        </nav>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-[#1A3320] bg-black/10">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-hojicha-800 text-white flex items-center justify-center font-bold text-[10px] select-none border border-[#244D2E]">
              田
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-bold text-white truncate">田中 誠 (代表)</div>
              <div className="text-[8px] text-[#A2C7AA] font-mono">管理者</div>
            </div>
          </div>
        </div>
      </aside>

      {/* --- Overlay for Mobile Menu --- */}
      {mobileMenuOpen && (
        <div 
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/30 backdrop-blur-xs z-30 md:hidden"
        ></div>
      )}

      {/* --- Main Dashboard Container --- */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Sticky Top Navigation Bar (High-Density Compact) */}
        <header className="sticky top-0 z-20 h-11 bg-white border-b border-zinc-200 flex items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2.5">
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="p-1 -ml-1 rounded-md text-zinc-500 hover:bg-zinc-100 md:hidden cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="text-[10px] text-zinc-400 flex items-center gap-1">
              <span className="font-semibold text-hojicha-900">ほうじ茶</span>
              <span>›</span>
              <span className="text-zinc-700 font-medium">
                {activeTab === 'home' && 'ホーム'}
                {activeTab === 'events' && 'イベント一覧'}
                {activeTab === 'tasks' && 'タスク一覧'}
                {activeTab === 'settings' && '設定・初期化'}
                {activeTab === 'members' && '役員・メンバー'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-[10px] font-mono text-zinc-400 hidden sm:inline-block bg-zinc-50 border border-zinc-200 px-2 py-0.5 rounded">
              日付: {simulationDateStr}
            </span>
            <button 
              onClick={() => setViewMode('public')}
              className="bg-hojicha-50 hover:bg-hojicha-100 text-hojicha-900 text-[10px] font-bold px-2.5 py-1 rounded border border-hojicha-200 flex items-center gap-1 transition-all cursor-pointer"
            >
              <Eye className="w-3 h-3 shrink-0" />
              <span className="hidden xs:inline">公開HPを見る</span>
            </button>

            <button 
              onClick={handleResetData}
              className="text-zinc-400 hover:text-red-600 p-1 rounded hover:bg-zinc-50 transition-colors cursor-pointer"
              title="データを初期化"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </header>

        {/* --- Content Body --- */}
        <div className="p-3.5 md:p-5 max-w-5xl w-full mx-auto flex-1 flex flex-col gap-4">
          
          {/* HOME TAB VIEW */}
          {activeTab === 'home' && (
            <>
              {/* Welcoming Header (Compact Bento Panel) */}
              <div className="bg-white rounded-lg border border-zinc-200 p-4 shadow-flat-border relative overflow-hidden bg-gradient-to-br from-white to-hojicha-50/10">
                <div className="absolute top-0 right-0 w-24 h-24 bg-hojicha-50 rounded-full blur-xl -z-10 opacity-60"></div>
                <div className="text-[10px] font-mono text-hojicha-700/70 font-semibold tracking-wider mb-1 uppercase">
                  {formattedDate}
                </div>
                <h2 className="text-base md:text-lg font-bold text-zinc-900 tracking-tight flex items-center gap-1.5">
                  <span>おかえり、{settings.name} 👋</span>
                </h2>
                <p className="text-[11px] text-zinc-500 mt-0.5 leading-relaxed font-light">
                  サークル運営情報を1か所で一括管理中。近日開催イベントや進行中のタスクを確認し、テスト評価も行えます。
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button 
                    onClick={() => setIsEventModalOpen(true)}
                    className="bg-[#15321B] hover:bg-hojicha-800 text-white text-[10px] font-semibold px-3 py-1.5 rounded-md shadow-xs transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>イベントを作成</span>
                  </button>
                  <button 
                    onClick={() => setIsTaskModalOpen(true)}
                    className="bg-white hover:bg-zinc-50 text-zinc-700 border border-zinc-200 text-[10px] font-semibold px-3 py-1.5 rounded-md shadow-xs transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3 text-zinc-400" />
                    <span>タスクを追加</span>
                  </button>
                </div>
              </div>

              {/* KPI Quick Indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                
                {/* KPI 1: Events Count */}
                <div 
                  onClick={() => setActiveTab('events')}
                  className="bg-white rounded-lg border border-zinc-200 p-3.5 hover:border-hojicha-500/50 cursor-pointer transition-all shadow-flat-border flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                      <CalendarDays className="w-3.5 h-3.5 text-hojicha-700" />
                      <span>直近予定イベント</span>
                    </div>
                    <div className="text-2xl font-mono font-bold text-hojicha-900 leading-none">
                      {sortedUpcomingEvents.length}
                    </div>
                  </div>
                  <div className="text-[10px] text-hojicha-700 hover:underline mt-2 flex items-center gap-0.5">
                    <span>月内の予定を見る</span>
                    <ChevronRight className="w-3 h-3" />
                  </div>
                </div>

                {/* KPI 2: Tasks Count & Bar */}
                <div 
                  onClick={() => setActiveTab('tasks')}
                  className="bg-white rounded-lg border border-zinc-200 p-3.5 hover:border-hojicha-500/50 cursor-pointer transition-all shadow-flat-border flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                      <CheckSquare2 className="w-3.5 h-3.5 text-hojicha-700" />
                      <span>未完了タスク</span>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-mono font-bold text-hojicha-900 leading-none">
                        {uncompletedTasks.length}
                      </span>
                      <span className="text-[10px] text-zinc-400">/ {tasks.length} 件</span>
                    </div>
                  </div>
                  <div className="mt-2">
                    <div className="flex justify-between text-[9px] text-zinc-400 mb-0.5 font-mono">
                      <span>完了率: {completionPercentage}%</span>
                    </div>
                    <div className="w-full bg-zinc-100 h-1 rounded-full overflow-hidden">
                      <div 
                        className="bg-hojicha-700 h-full transition-all duration-300" 
                        style={{ width: `${completionPercentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* KPI 3: Next Event Date Countdown */}
                <div className="bg-white rounded-lg border border-zinc-200 p-3.5 shadow-flat-border flex flex-col justify-between">
                  <div>
                    <div className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-hojicha-700" />
                      <span>次の予定まで</span>
                    </div>
                    <div className="text-2xl font-mono font-bold text-hojicha-900 leading-none flex items-baseline gap-0.5">
                      {daysUntilNextEvent !== null ? (
                        <>
                          <span>{daysUntilNextEvent}</span>
                          <span className="text-[10px] font-sans font-semibold text-zinc-500">日</span>
                        </>
                      ) : (
                        <span className="text-xs font-sans font-bold text-zinc-400">予定なし</span>
                      )}
                    </div>
                  </div>
                  <div className="text-[10px] text-zinc-400 mt-2 truncate font-light">
                    {nextEvent ? `次: ${nextEvent.title}` : '新規追加してください'}
                  </div>
                </div>

              </div>

              {/* Grid with 2 Columns: Events (left) & Tasks (right) - High-Density Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                
                {/* LEFT: 近日イベントセクション */}
                <div className="bg-white rounded-lg border border-zinc-200 shadow-flat-border flex flex-col overflow-hidden">
                  <div className="px-3.5 py-2.5 border-b border-zinc-100 bg-zinc-50/50 flex items-center justify-between">
                    <h3 className="font-bold text-xs tracking-wide text-hojicha-900 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-hojicha-800"></span>
                      <span>近日イベント</span>
                    </h3>
                    <button 
                      onClick={() => navigateToTab('events')}
                      className="text-[10px] font-semibold text-hojicha-800 hover:text-hojicha-900 flex items-center gap-0.5 cursor-pointer"
                    >
                      <span>すべて表示</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="divide-y divide-zinc-100 flex-1">
                    {sortedUpcomingEvents.length > 0 ? (
                      sortedUpcomingEvents.slice(0, 3).map(event => {
                        const eventDate = new Date(event.date);
                        return (
                          <div 
                            key={event.id}
                            onClick={() => setSelectedEvent(event)}
                            className="p-3 hover:bg-hojicha-50/40 transition-colors cursor-pointer flex items-center gap-3"
                          >
                            <div className="text-center shrink-0 w-10">
                              <div className="text-[9px] font-mono text-zinc-400 uppercase font-bold leading-none">
                                {eventDate.toLocaleDateString('ja-JP', { month: 'short' })}
                              </div>
                              <div className="text-base font-mono font-bold text-hojicha-900 mt-0.5 leading-none">
                                {eventDate.getDate()}
                              </div>
                            </div>

                            <div className="w-px h-6 bg-zinc-200 shrink-0"></div>

                            <div className="flex-1 min-w-0">
                              <h4 className="text-[11px] font-bold text-zinc-800 truncate">{event.title}</h4>
                              <div className="text-[9px] text-zinc-400 flex items-center gap-1.5 mt-0.5 font-light">
                                <span className="truncate">{event.location}</span>
                                <span>•</span>
                                <span className="shrink-0 font-mono">{event.time}</span>
                              </div>
                            </div>

                            <span className="text-[9px] font-semibold bg-hojicha-50 text-hojicha-800 border border-hojicha-100/60 px-2 py-0.5 rounded shrink-0">
                              {event.category}
                            </span>
                          </div>
                        );
                      })
                    ) : (
                      <div className="p-6 text-center text-zinc-400 text-[11px] font-light">
                        近日中に予定されているサークルイベントはありません。
                      </div>
                    )}
                  </div>
                  
                  {/* Event quick add footer */}
                  <div className="px-3.5 py-2 bg-zinc-50 border-t border-zinc-100 flex justify-end">
                    <button 
                      onClick={() => setIsEventModalOpen(true)}
                      className="text-[10px] text-hojicha-900 hover:text-hojicha-700 font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <PlusCircle className="w-3.5 h-3.5 text-hojicha-700" />
                      <span>新しい予定を登録</span>
                    </button>
                  </div>
                </div>

                {/* RIGHT: 未完了タスクセクション */}
                <div className="bg-white rounded-lg border border-zinc-200 shadow-flat-border flex flex-col overflow-hidden">
                  <div className="px-3.5 py-2.5 border-b border-zinc-100 bg-zinc-50/50 flex items-center justify-between">
                    <h3 className="font-bold text-xs tracking-wide text-hojicha-900 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-hojicha-800"></span>
                      <span>未完了の運営タスク</span>
                    </h3>
                    <button 
                      onClick={() => navigateToTab('tasks')}
                      className="text-[10px] font-semibold text-hojicha-800 hover:text-hojicha-900 flex items-center gap-0.5 cursor-pointer"
                    >
                      <span>すべて表示</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="divide-y divide-zinc-100 flex-1">
                    {uncompletedTasks.length > 0 ? (
                      uncompletedTasks.slice(0, 4).map(task => (
                        <div 
                          key={task.id}
                          className="px-3 py-2.5 hover:bg-hojicha-50/40 transition-colors flex items-center justify-between gap-2.5 group"
                        >
                          <div className="flex items-center gap-2 flex-1 min-w-0">
                            <button 
                              onClick={() => toggleTaskCompletion(task.id)}
                              className="w-4 h-4 rounded border border-zinc-300 hover:border-hojicha-500 flex items-center justify-center transition-all bg-white hover:bg-hojicha-50 shrink-0 cursor-pointer"
                            >
                              {/* Checkbox */}
                            </button>
                            <span className="text-[11px] font-medium text-zinc-700 truncate">{task.title}</span>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {task.dueDate && (
                              <span className="text-[9px] text-zinc-400 font-mono">
                                期限: {task.dueDate.replace('2026-', '').replace('-', '/')}
                              </span>
                            )}
                            <span className="text-[9px] font-mono font-bold bg-zinc-100 text-zinc-500 px-1.5 py-0.2 border border-zinc-200/50 rounded">
                              {task.category}
                            </span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-6 text-center text-zinc-400 text-[11px] font-light">
                        🎉 すべてのタスクが完了しています！
                      </div>
                    )}
                  </div>

                  {/* Task quick add footer */}
                  <div className="px-3.5 py-2 bg-zinc-50 border-t border-zinc-100 flex justify-end">
                    <button 
                      onClick={() => setIsTaskModalOpen(true)}
                      className="text-[10px] text-hojicha-900 hover:text-hojicha-700 font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <PlusCircle className="w-3.5 h-3.5 text-hojicha-700" />
                      <span>新規タスクを追加</span>
                    </button>
                  </div>
                </div>

              </div>

              {/* CTA Action Buttons for Testing */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                
                <button 
                  onClick={() => navigateToTab('events')}
                  className="bg-[#15321B] hover:bg-[#1C3E24] text-white rounded-lg p-4 text-left flex items-start gap-3 transition-all shadow-flat-border group cursor-pointer"
                >
                  <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-xs text-white flex items-center gap-0.5">
                      <span>イベント一覧を開く</span>
                      <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                    <p className="text-[10px] text-zinc-300 mt-0.5 font-light">
                      全サークル日程を管理
                    </p>
                  </div>
                </button>

                <button 
                  onClick={() => navigateToTab('tasks')}
                  className="bg-[#15321B] hover:bg-[#1C3E24] text-white rounded-lg p-4 text-left flex items-start gap-3 transition-all shadow-flat-border group cursor-pointer"
                >
                  <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center shrink-0">
                    <CheckSquare className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-xs text-white flex items-center gap-0.5">
                      <span>タスク一覧を開く</span>
                      <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                    <p className="text-[10px] text-zinc-350 mt-0.5 font-light">
                      サークル内のタスク分担とステータスを可視化
                    </p>
                  </div>
                </button>

              </div>

              {/* Feedback Board for MVP Validation */}
              <div className="mt-4">
                <FeedbackPanel />
              </div>
            </>
          )}

          {/* EVENTS LIST TAB VIEW */}
          {activeTab === 'events' && (
            <div className="space-y-4">
              
              {/* Header card with add action */}
              <div className="bg-white rounded-lg border border-zinc-200 p-4 shadow-flat-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-gradient-to-r from-white to-hojicha-50/5">
                <div>
                  <h2 className="text-sm font-bold text-zinc-900 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-hojicha-700" />
                    <span>イベント予定一覧</span>
                  </h2>
                  <p className="text-[11px] text-zinc-500 mt-0.5 font-light">
                    サークルの年間行事や定例練習会。登録内容は公開HPに自動で同期・反映されます。
                  </p>
                </div>
                
                <button 
                  onClick={() => setIsEventModalOpen(true)}
                  className="bg-[#15321B] hover:bg-[#1C3E24] text-white text-[10px] font-semibold px-3 py-1.5 rounded-md shadow-xs transition-all flex items-center gap-1 cursor-pointer self-start sm:self-center"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>新規イベント登録</span>
                </button>
              </div>

              {/* Real Event Grid List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {events.length > 0 ? (
                  events.map(event => {
                    const eventDate = new Date(event.date);
                    const isUpcoming = eventDate >= simulationDate;

                    return (
                      <div 
                        key={event.id}
                        className={`bg-white rounded-lg border p-4 shadow-flat-border relative flex flex-col justify-between transition-all hover:border-hojicha-500/30 ${
                          isUpcoming ? 'border-zinc-200' : 'border-zinc-200/60 opacity-65'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2.5">
                            <span className="text-[9px] font-mono font-bold bg-hojicha-50 text-hojicha-900 px-2 py-0.5 rounded border border-hojicha-100/60 uppercase">
                              {event.category}
                            </span>
                            <div className="flex items-center gap-1">
                              <span className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded border ${
                                isUpcoming ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-zinc-50 text-zinc-400 border-zinc-200'
                              }`}>
                                {isUpcoming ? '予定' : '過去'}
                              </span>
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteEvent(event.id);
                                }}
                                className="p-1 rounded text-zinc-300 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                                title="イベントの削除"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <h3 className="font-bold text-xs text-zinc-850 mb-1.5">{event.title}</h3>
                          
                          <div className="space-y-1 text-[11px] text-zinc-500 font-light mb-3">
                            <div className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                              <span className="font-mono">{event.date.replace(/-/g, '/')}（{eventDate.toLocaleDateString('ja-JP', {weekday: 'short'})}） {event.time}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                              <span className="truncate">{event.location || '指定なし'}</span>
                            </div>
                          </div>

                          {event.description && (
                            <p className="text-[10px] text-zinc-500 bg-zinc-50 p-2 rounded font-light leading-relaxed border border-zinc-100 mb-3 line-clamp-2">
                              {event.description}
                            </p>
                          )}
                        </div>

                        <div className="border-t border-zinc-100 pt-2 flex items-center justify-between text-[10px] text-zinc-400">
                          <span>登録：管理者</span>
                          <button 
                            onClick={() => setSelectedEvent(event)}
                            className="text-hojicha-800 hover:underline font-bold flex items-center gap-0.5 cursor-pointer bg-none border-none"
                          >
                            <span>詳細・参加者を確認</span>
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="col-span-full py-12 bg-white border border-zinc-200 rounded-lg text-center text-zinc-400 text-[11px] font-light">
                    登録されているイベント予定がありません。
                  </div>
                )}
              </div>

            </div>
          )}

          {/* TASKS LIST TAB VIEW */}
          {activeTab === 'tasks' && (
            <div className="space-y-4">
              
              {/* Header card with action */}
              <div className="bg-white rounded-lg border border-zinc-200 p-4 shadow-flat-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-gradient-to-r from-white to-hojicha-50/5">
                <div>
                  <h2 className="text-sm font-bold text-zinc-900 flex items-center gap-1.5">
                    <CheckSquare className="w-4 h-4 text-hojicha-700" />
                    <span>タスク運営管理</span>
                  </h2>
                  <p className="text-[11px] text-zinc-500 mt-0.5 font-light">
                    「ポスター印刷」「教室予約」などのタスク。チェックを入れるとリアルタイムで完了トレイに移動します。
                  </p>
                </div>
                
                <button 
                  onClick={() => setIsTaskModalOpen(true)}
                  className="bg-[#15321B] hover:bg-[#1C3E24] text-white text-[10px] font-semibold px-3 py-1.5 rounded-md shadow-xs transition-all flex items-center gap-1 cursor-pointer self-start sm:self-center"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>新規タスク追加</span>
                </button>
              </div>

              {/* Interactive task lists grouped by status */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* 1. To Do (Uncompleted) Panel */}
                <div className="bg-white rounded-lg border border-zinc-200 overflow-hidden shadow-flat-border">
                  <div className="px-3.5 py-2 bg-zinc-50 border-b border-zinc-200 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-zinc-700 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                      未完了のタスク ({uncompletedTasks.length})
                    </span>
                  </div>
                  
                  <div className="divide-y divide-zinc-100">
                    {uncompletedTasks.length > 0 ? (
                      uncompletedTasks.map(task => (
                        <div 
                          key={task.id}
                          className="p-3 hover:bg-hojicha-50/20 transition-all flex items-start gap-2.5 group"
                        >
                          <button 
                            onClick={() => toggleTaskCompletion(task.id)}
                            className="w-4 h-4 rounded border border-zinc-300 hover:border-hojicha-500 flex items-center justify-center transition-all bg-white hover:bg-hojicha-50 shrink-0 mt-0.5 cursor-pointer"
                          >
                          </button>
                          
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold text-xs text-zinc-800">{task.title}</div>
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5 text-[10px] text-zinc-400 font-light">
                              {task.assignee && <span>担当: {task.assignee}</span>}
                              {task.assignee && task.dueDate && <span>•</span>}
                              {task.dueDate && <span className="font-mono">期限: {task.dueDate.replace(/-/g, '/')}</span>}
                              <span>•</span>
                              <span className={`font-semibold uppercase font-mono ${
                                task.priority === 'high' ? 'text-red-500' : task.priority === 'medium' ? 'text-amber-600' : 'text-zinc-400'
                              }`}>
                                {task.priority === 'high' ? '優先：高' : task.priority === 'medium' ? '優先：中' : '優先：低'}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1 shrink-0 ml-1">
                            <span className="text-[9px] font-mono font-bold bg-hojicha-50 text-hojicha-900 px-1.5 py-0.2 border border-hojicha-100/50 rounded">
                              {task.category}
                            </span>
                            <button 
                              onClick={() => handleDeleteTask(task.id)}
                              className="p-1 rounded text-zinc-300 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer opacity-0 group-hover:opacity-100"
                              title="タスク削除"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-6 text-center text-zinc-400 text-[11px] font-light">
                        🎉 現在、未完了のタスクはありません！
                      </div>
                    )}
                  </div>
                </div>

                {/* 2. Done (Completed) Panel */}
                <div className="bg-white rounded-lg border border-zinc-200 overflow-hidden shadow-flat-border">
                  <div className="px-3.5 py-2 bg-zinc-50 border-b border-zinc-200 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-zinc-600 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      完了済み ({completedTasksCount})
                    </span>
                  </div>

                  <div className="divide-y divide-zinc-100">
                    {tasks.filter(t => t.completed).length > 0 ? (
                      tasks.filter(t => t.completed).map(task => (
                        <div 
                          key={task.id}
                          className="p-3 bg-zinc-50/30 hover:bg-zinc-50 transition-all flex items-start gap-2.5 group"
                        >
                          <button 
                            onClick={() => toggleTaskCompletion(task.id)}
                            className="w-4 h-4 rounded border border-zinc-300 bg-hojicha-900 flex items-center justify-center transition-all shrink-0 mt-0.5 cursor-pointer text-white"
                          >
                            <span className="text-[9px] font-bold leading-none">✓</span>
                          </button>

                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-xs text-zinc-400 line-through">{task.title}</div>
                            <div className="text-[10px] text-zinc-350 mt-0.5 font-light">
                              {task.assignee && <span>担当: {task.assignee}</span>}
                              <span> • 完了済み</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1 shrink-0 ml-1">
                            <span className="text-[9px] font-mono font-bold bg-zinc-100 text-zinc-400 px-1.5 py-0.2 rounded">
                              {task.category}
                            </span>
                            <button 
                              onClick={() => handleDeleteTask(task.id)}
                              className="p-1 rounded text-zinc-300 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer opacity-0 group-hover:opacity-100"
                              title="タスク削除"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-6 text-center text-zinc-300 text-[11px] font-light">
                        完了済みのタスクはありません。タスクを終わらせてチェックしてみましょう！
                      </div>
                    )}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* SETTINGS / DATA INITIALIZATION TAB VIEW */}
          {activeTab === 'settings' && (
            <div className="space-y-4">
              
              {/* Settings Card */}
              <div className="bg-white rounded-lg border border-zinc-200 p-4 shadow-flat-border">
                <div className="flex items-center gap-1.5 mb-3">
                  <Settings className="w-4 h-4 text-hojicha-900" />
                  <h2 className="text-sm font-bold text-zinc-900">サークル基本情報の編集</h2>
                </div>
                <p className="text-[11px] text-zinc-500 font-light mb-4">
                  こちらで編集したサークル名や大学名、紹介文などは、ホーム画面や新歓用公開ホームページに瞬時に反映されます。
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 mb-1">サークル名</label>
                    <input 
                      type="text"
                      value={settings.name}
                      onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                      placeholder="例: 軽音楽部、サッカーサークル"
                      className="w-full text-xs p-2 border border-zinc-200 rounded focus:outline-none focus:ring-1 focus:ring-hojicha-500 font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 mb-1">所属大学名</label>
                    <input 
                      type="text"
                      value={settings.university}
                      onChange={(e) => setSettings({ ...settings, university: e.target.value })}
                      placeholder="例: 東京大学、慶應義塾大学"
                      className="w-full text-xs p-2 border border-zinc-200 rounded focus:outline-none focus:ring-1 focus:ring-hojicha-500 font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 mb-1">サークル・カテゴリ</label>
                    <input 
                      type="text"
                      value={settings.category}
                      onChange={(e) => setSettings({ ...settings, category: e.target.value })}
                      placeholder="例: 音楽系公認サークル、体育会サッカー部"
                      className="w-full text-xs p-2 border border-zinc-200 rounded focus:outline-none focus:ring-1 focus:ring-hojicha-500 font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 mb-1">メンバー数 (人)</label>
                    <input 
                      type="number"
                      value={settings.memberCount}
                      onChange={(e) => setSettings({ ...settings, memberCount: parseInt(e.target.value) || 0 })}
                      className="w-full text-xs p-2 border border-zinc-200 rounded focus:outline-none focus:ring-1 focus:ring-hojicha-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 mb-1">絵文字アバターアイコン</label>
                    <input 
                      type="text"
                      value={settings.avatarEmoji}
                      onChange={(e) => setSettings({ ...settings, avatarEmoji: e.target.value })}
                      maxLength={2}
                      className="w-full text-xs p-2 border border-zinc-200 rounded text-center font-bold focus:outline-none focus:ring-1 focus:ring-hojicha-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 mb-1">設立年 (西暦)</label>
                    <input 
                      type="number"
                      value={settings.foundedYear}
                      onChange={(e) => setSettings({ ...settings, foundedYear: parseInt(e.target.value) || 2026 })}
                      className="w-full text-xs p-2 border border-zinc-200 rounded focus:outline-none focus:ring-1 focus:ring-hojicha-500 font-mono"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold text-zinc-500 mb-1">サークルのキャッチコピー・簡単な紹介文</label>
                    <textarea 
                      rows={2}
                      value={settings.tagline}
                      onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                      placeholder="新歓ページの上部に表示される短いメッセージです。"
                      className="w-full text-xs p-2 border border-zinc-200 rounded focus:outline-none focus:ring-1 focus:ring-hojicha-500 font-sans"
                    ></textarea>
                  </div>
                </div>

                <div className="mt-4 flex justify-end">
                  <div className="bg-emerald-50 text-emerald-800 text-[10px] font-semibold px-2 py-0.5 rounded border border-emerald-100 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    自動保存されました
                  </div>
                </div>
              </div>

              {/* Data Initialization Card */}
              <div className="bg-red-50 border border-red-200/60 rounded-lg p-4 shadow-flat-border">
                <h3 className="text-xs font-bold text-red-800 mb-1">データの初期化・リセット</h3>
                <p className="text-[11px] text-red-600/80 font-light mb-3 leading-relaxed">
                  追加したイベントや完了したタスクのデータ、サークル設定情報をすべて消去し、デフォルトのデモ状態（軽音楽部のBBQやポスター印刷等）に戻します。
                </p>
                <button 
                  onClick={handleResetData}
                  className="bg-red-700 hover:bg-red-800 text-white text-[10px] font-semibold px-3 py-1.5 rounded transition-all flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>アプリデータを初期設定にリセット</span>
                </button>
              </div>

            </div>
          )}

          {/* MEMBERS LIST TAB VIEW */}
          {activeTab === 'members' && (
            <div className="space-y-4">
              
              {/* Header card */}
              <div className="bg-white rounded-lg border border-zinc-200 p-4 shadow-flat-border bg-gradient-to-r from-white to-hojicha-50/5">
                <h2 className="text-sm font-bold text-zinc-900 flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-hojicha-700" />
                  <span>役員・部員メンバーリスト ({settings.memberCount}名)</span>
                </h2>
                <p className="text-[11px] text-zinc-500 mt-0.5 font-light">
                  サークルの運営体制と役割分担を一覧化できます（テスト体験用のデモデータです）。
                </p>
              </div>

              {/* Members Mock Table */}
              <div className="bg-white rounded-lg border border-zinc-200 overflow-hidden shadow-flat-border">
                <div className="divide-y divide-zinc-100">
                  <div className="px-4 py-2.5 flex items-center justify-between hover:bg-zinc-50/40">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-hojicha-900 text-white flex items-center justify-center font-bold text-xs select-none">
                        田
                      </div>
                      <div>
                        <div className="font-bold text-xs text-zinc-800">田中 誠</div>
                        <div className="text-[10px] text-zinc-400 font-light">工学部3年</div>
                      </div>
                    </div>
                    <span className="text-[9px] font-bold bg-amber-50 text-amber-800 border border-amber-100 px-2 py-0.5 rounded font-sans">
                      代表・機材統括
                    </span>
                  </div>

                  <div className="px-4 py-2.5 flex items-center justify-between hover:bg-zinc-50/40">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-hojicha-800 text-white flex items-center justify-center font-bold text-xs select-none">
                        山
                      </div>
                      <div>
                        <div className="font-bold text-xs text-zinc-800">山田 花子</div>
                        <div className="text-[10px] text-zinc-400 font-light">文学部3年</div>
                      </div>
                    </div>
                    <span className="text-[9px] font-bold bg-hojicha-50 text-hojicha-800 border border-hojicha-150 px-2 py-0.5 rounded font-sans">
                      副代表・企画運営
                    </span>
                  </div>

                  <div className="px-4 py-2.5 flex items-center justify-between hover:bg-zinc-50/40">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-hojicha-700 text-white flex items-center justify-center font-bold text-xs select-none">
                        佐
                      </div>
                      <div>
                        <div className="font-bold text-xs text-zinc-800">佐藤 健</div>
                        <div className="text-[10px] text-zinc-400 font-light">経済学部2年</div>
                      </div>
                    </div>
                    <span className="text-[9px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-150 px-2 py-0.5 rounded font-sans">
                      会計監事
                    </span>
                  </div>

                  <div className="px-4 py-2.5 flex items-center justify-between hover:bg-zinc-50/40">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-hojicha-600 text-white flex items-center justify-center font-bold text-xs select-none">
                        鈴
                      </div>
                      <div>
                        <div className="font-bold text-xs text-zinc-800">鈴木 彩音</div>
                        <div className="text-[10px] text-zinc-400 font-light">教養学部2年</div>
                      </div>
                    </div>
                    <span className="text-[9px] font-bold bg-blue-50 text-blue-800 border border-blue-150 px-2 py-0.5 rounded font-sans">
                      広報・SNS運用
                    </span>
                  </div>

                  <div className="p-4 text-center bg-zinc-50/40 text-zinc-400 text-[11px] font-light">
                    ＋ 他 {settings.memberCount - 4} 名のメンバーが名簿に登録されています。
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>

      {/* ================= MODAL DIALOGS ================= */}

      {/* 1. Add Event Modal */}
      {isEventModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border border-gray-100">
            <div className="bg-hojicha-900 text-white px-5 py-4 flex items-center justify-between">
              <span className="font-bold text-sm">新規予定を登録</span>
              <button 
                onClick={() => setIsEventModalOpen(false)}
                className="text-white/70 hover:text-white p-1 rounded-md cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddEvent} className="p-5 space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5">イベント名 *</label>
                <input 
                  type="text"
                  required
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                  placeholder="例: サマー合同ライブ、新歓体験会"
                  className="w-full text-xs p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-hojicha-500 bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5">日付 *</label>
                  <input 
                    type="date"
                    required
                    value={newEvent.date}
                    onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                    className="w-full text-xs p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-hojicha-500 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5">開始時間 *</label>
                  <input 
                    type="time"
                    required
                    value={newEvent.time}
                    onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                    className="w-full text-xs p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-hojicha-500 bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5">場所</label>
                <input 
                  type="text"
                  value={newEvent.location}
                  onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                  placeholder="例: 学生会館3F、学外スタジオ"
                  className="w-full text-xs p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-hojicha-500 bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5">カテゴリ</label>
                  <select 
                    value={newEvent.category}
                    onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value as any })}
                    className="w-full text-xs p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-hojicha-500 bg-white"
                  >
                    <option value="練習">練習</option>
                    <option value="会議">会議</option>
                    <option value="新歓">新歓</option>
                    <option value="ライブ">ライブ</option>
                    <option value="合宿">合宿</option>
                    <option value="その他">その他</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5">予想参加人数 (人)</label>
                  <input 
                    type="number"
                    value={newEvent.attendeesCount}
                    onChange={(e) => setNewEvent({ ...newEvent, attendeesCount: parseInt(e.target.value) || 0 })}
                    className="w-full text-xs p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-hojicha-500 bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5">内容・備考</label>
                <textarea 
                  rows={3}
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                  placeholder="持ち物やタイムスケジュールなど"
                  className="w-full text-xs p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-hojicha-500 bg-white"
                ></textarea>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button 
                  type="button"
                  onClick={() => setIsEventModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-semibold rounded-lg transition-all cursor-pointer"
                >
                  キャンセル
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2 bg-hojicha-900 hover:bg-hojicha-800 text-white text-xs font-semibold rounded-lg transition-all shadow-xs cursor-pointer"
                >
                  予定を登録する
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. Add Task Modal */}
      {isTaskModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border border-gray-100">
            <div className="bg-hojicha-900 text-white px-5 py-4 flex items-center justify-between">
              <span className="font-bold text-sm">タスクを追加</span>
              <button 
                onClick={() => setIsTaskModalOpen(false)}
                className="text-white/70 hover:text-white p-1 rounded-md cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddTask} className="p-5 space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5">タスク名 *</label>
                <input 
                  type="text"
                  required
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  placeholder="例: 案内チラシの作成、合宿先の宿に電話"
                  className="w-full text-xs p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-hojicha-500 bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5">担当者</label>
                  <input 
                    type="text"
                    value={newTask.assignee}
                    onChange={(e) => setNewTask({ ...newTask, assignee: e.target.value })}
                    placeholder="例: 田中、広報係"
                    className="w-full text-xs p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-hojicha-500 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5">期限日</label>
                  <input 
                    type="date"
                    value={newTask.dueDate}
                    onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                    className="w-full text-xs p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-hojicha-500 bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5">タスク・カテゴリ</label>
                  <select 
                    value={newTask.category}
                    onChange={(e) => setNewTask({ ...newTask, category: e.target.value as any })}
                    className="w-full text-xs p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-hojicha-500 bg-white"
                  >
                    <option value="広報">広報</option>
                    <option value="会場">会場</option>
                    <option value="会計">会計</option>
                    <option value="機材">機材</option>
                    <option value="企画">企画</option>
                    <option value="その他">その他</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5">優先度</label>
                  <select 
                    value={newTask.priority}
                    onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as any })}
                    className="w-full text-xs p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-hojicha-500 bg-white"
                  >
                    <option value="low">低 (Low)</option>
                    <option value="medium">中 (Medium)</option>
                    <option value="high">高 (High)</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button 
                  type="button"
                  onClick={() => setIsTaskModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-semibold rounded-lg transition-all cursor-pointer"
                >
                  キャンセル
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2 bg-hojicha-900 hover:bg-hojicha-800 text-white text-xs font-semibold rounded-lg transition-all shadow-xs cursor-pointer"
                >
                  タスクを追加
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. Event Detail Dialog */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border border-gray-100">
            <div className="bg-hojicha-900 text-white px-5 py-4 flex items-center justify-between">
              <span className="text-xs font-bold bg-white/10 px-2 py-0.5 rounded border border-white/20">
                {selectedEvent.category}
              </span>
              <button 
                onClick={() => setSelectedEvent(null)}
                className="text-white/70 hover:text-white p-1 rounded-md cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <h3 className="text-base font-bold text-gray-800 mb-1">{selectedEvent.title}</h3>
                <span className="text-[10px] text-gray-400">イベント管理番号: {selectedEvent.id}</span>
              </div>

              <div className="space-y-2 text-xs text-gray-600 font-light border-y border-gray-100 py-3">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-hojicha-700 shrink-0" />
                  <span>{selectedEvent.date.replace('-', '/').replace('-', '/')} {selectedEvent.time} 開始</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-hojicha-700 shrink-0" />
                  <span>場所: {selectedEvent.location || '未定'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-hojicha-700 shrink-0" />
                  <span>予想参加者数: {selectedEvent.attendeesCount || 0}名</span>
                </div>
              </div>

              {selectedEvent.description && (
                <div>
                  <h4 className="text-[10px] font-bold text-gray-400 uppercase mb-1">イベント詳細メモ</h4>
                  <p className="text-xs text-gray-600 bg-gray-50 p-3 rounded-lg border border-gray-100 leading-relaxed font-light whitespace-pre-wrap">
                    {selectedEvent.description}
                  </p>
                </div>
              )}

              <div className="pt-2 flex justify-between gap-2">
                <button 
                  onClick={() => handleDeleteEvent(selectedEvent.id)}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50 text-xs px-3 py-2 rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>この予定を削除</span>
                </button>
                <button 
                  onClick={() => setSelectedEvent(null)}
                  className="bg-hojicha-900 hover:bg-hojicha-800 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-all cursor-pointer"
                >
                  閉じる
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
