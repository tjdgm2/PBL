import React, { useMemo } from 'react';
import { useCircleData } from '../context/CircleDataContext';
import type { CircleTask } from '../models/circle';
import { CalendarDays, CheckSquare2, Clock, PlusCircle, ChevronRight, Sparkles } from 'lucide-react';

interface DashboardScreenProps {
  onOpenEventModal: () => void;
  onOpenTaskModal: () => void;
  onEditTask: (task: CircleTask) => void;
}

export default function DashboardScreen({ onOpenEventModal, onOpenTaskModal, onEditTask, }: DashboardScreenProps) {
  const { settings, events, tasks, completeTaskWithUndo, setSelectedEvent } = useCircleData();

  const simulationDate = new Date('2026-06-23');
  const sortedUpcomingEvents = useMemo(
    () => [...events].filter((event) => new Date(event.date) >= simulationDate).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
    [events],
  );

  const uncompletedTasks = useMemo(() => tasks.filter((task) => !task.completed), [tasks]);
  const completionPercentage = tasks.length > 0 ? Math.round((tasks.filter((task) => task.completed).length / tasks.length) * 100) : 0;
  const nextEvent = sortedUpcomingEvents[0];
  const daysUntilNextEvent = nextEvent
    ? Math.ceil((new Date(nextEvent.date).getTime() - simulationDate.getTime()) / (1000 * 60 * 60 * 24))
    : null;

  return (
    <div className="stack-md">
      <section className="rounded-[28px] border border-zinc-200 bg-white/95 p-5 shadow-[0_16px_32px_rgba(15,23,42,0.08)] sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-3xl">{settings.avatarEmoji || '🌿'}</span>
            <div className="text-[10px] uppercase tracking-[0.32em] text-zinc-500 mb-2">{settings.university} / {settings.category}</div>
            <h1 className="text-2xl font-bold text-zinc-900">おかえり、{settings.name}</h1>
            <p className="mt-2 text-sm text-zinc-600 leading-relaxed">運営情報を1つに集約して、新歓期の準備やイベント進行をスマートに。公開ページもすぐに確認できます。</p>
            <p>{settings.tagline || '紹介文はまだありません'}</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button onClick={onOpenEventModal} className="inline-flex items-center gap-2 rounded-2xl bg-[#15321B] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#1C4929]">
              <PlusCircle className="w-4 h-4" /> イベント登録
            </button>
            <button onClick={onOpenTaskModal} className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-50">
              <PlusCircle className="w-4 h-4 text-hojicha-700" /> タスク追加
            </button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <article className="rounded-[24px] border border-zinc-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-zinc-400 mb-3">
            <CalendarDays className="w-4 h-4 text-hojicha-700" />
            近日イベント
          </div>
          <div className="text-3xl font-bold text-hojicha-900">{sortedUpcomingEvents.length}</div>
          <p className="mt-2 text-xs text-zinc-500">次のイベントまでの予定を確認できます。</p>
        </article>
        <article className="rounded-3xl bg-white border border-zinc-200 p-4 shadow-sm">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-zinc-400 mb-3">
            <CheckSquare2 className="w-4 h-4 text-hojicha-700" />
            タスク進捗
          </div>
          <div className="text-3xl font-bold text-hojicha-900">{uncompletedTasks.length} / {tasks.length}</div>
          <div className="mt-3 h-2 rounded-full bg-zinc-100 overflow-hidden">
            <div className="h-full bg-hojicha-700 transition-all duration-300" style={{ width: `${completionPercentage}%` }} />
          </div>
          <p className="mt-2 text-xs text-zinc-500">完了率 {completionPercentage}%</p>
        </article>
        <article className="rounded-3xl bg-white border border-zinc-200 p-4 shadow-sm">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-zinc-400 mb-3">
            <Clock className="w-4 h-4 text-hojicha-700" />
            次の予定
          </div>
          <div className="text-3xl font-bold text-hojicha-900">{daysUntilNextEvent ?? '—'}</div>
          <p className="mt-2 text-xs text-zinc-500">{nextEvent ? nextEvent.title : '現在、予定はありません。'}</p>
        </article>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[24px] border border-zinc-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-400 mb-2">近日イベント</p>
              <h2 className="text-lg font-semibold text-zinc-900">次の3件</h2>
            </div>
            <button onClick={() => setSelectedEvent(sortedUpcomingEvents[0] ?? null)} className="text-[11px] font-semibold text-hojicha-800 hover:text-hojicha-900 flex items-center gap-1">
              全て見る <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-3">
            {sortedUpcomingEvents.slice(0, 3).map((event) => (
              <button
                key={event.id}
                onClick={() => setSelectedEvent(event)}
                className="w-full rounded-3xl border border-zinc-100 p-4 text-left transition hover:border-hojicha-300 hover:bg-hojicha-50/60"
              >
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h3 className="text-sm font-semibold text-zinc-900 truncate">{event.title}</h3>
                  <span className="text-[10px] font-semibold text-hojicha-800 bg-hojicha-50 px-2 py-1 rounded-full">{event.category}</span>
                </div>
                <p className="text-[11px] text-zinc-500">{event.date.replace(/2026-/, '').replace(/-/g, '/')} • {event.time}</p>
                <p className="mt-2 text-[11px] text-zinc-500">{event.location}</p>
              </button>
            ))}
            {sortedUpcomingEvents.length === 0 && <p className="text-sm text-zinc-500">近日の予定は登録されていません。</p>}
          </div>
        </div>

        <div className="rounded-3xl bg-white border border-zinc-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-400 mb-2">進行中</p>
              <h2 className="text-lg font-semibold text-zinc-900">未完了タスク</h2>
            </div>
            <span className="text-[11px] text-zinc-500">{uncompletedTasks.length} 件</span>
          </div>
          <div className="space-y-3">
            {uncompletedTasks.slice(0, 4).map((task) => (
              
              <div
                key={task.id}
                role="button"
                tabIndex={0}
                onClick={() => onEditTask(task)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onEditTask(task);
                  }
                }}
                className="cursor-pointer rounded-3xl border border-zinc-100 bg-zinc-50 p-4 transition hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-white"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`mt-1 h-full min-h-10 w-1.5 shrink-0 rounded-full ${
                      task.color === 'rose'
                        ? 'bg-rose-500'
                        : task.color === 'blue'
                          ? 'bg-sky-500'
                          : task.color === 'emerald'
                            ? 'bg-emerald-500'
                            : task.color === 'violet'
                              ? 'bg-violet-500'
                              : task.color === 'slate'
                                ? 'bg-slate-500'
                                : 'bg-amber-500'
                    }`}
                  />

                  <div className="flex-1">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-zinc-900">
                        {task.title}
                      </p>

                      <span className="rounded-full border border-zinc-200 bg-white px-2 py-1 text-[10px] font-semibold uppercase text-zinc-700">
                        {task.category}
                      </span>
                    </div>

                    <p className="text-[11px] text-zinc-500">
                      {task.assignee
                        ? `担当: ${task.assignee}`
                        : '担当未設定'}
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <p className="text-[11px] text-zinc-500">
                        期限:{' '}
                        {task.dueDate
                          ?.replace(/2026-/, '')
                          .replace(/-/g, '/')}
                      </p>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          completeTaskWithUndo(task.id);
                        }}
                        className="shrink-0 rounded-xl bg-[#15321B] px-3 py-2 text-[11px] font-semibold text-white transition hover:bg-[#1C4929]"
                      >
                        完了
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {uncompletedTasks.length === 0 && <p className="text-sm text-zinc-500">現在、未完了タスクはありません。</p>}
          </div>
        </div>
      </section>

      <section>
      </section>
    </div>
  );
}
