import React, {useState} from 'react';
import { useCircleData } from '../context/CircleDataContext';
import { CheckSquare, PlusCircle, Trash2 } from 'lucide-react';
import type { CircleTask } from '../models/circle';

interface TasksScreenProps {
  onOpenTaskModal: () => void;
  onOpenMemberTaskModal: () => void;
  onEditTask: (task: CircleTask) => void;
}

export default function TasksScreen({ onOpenTaskModal, onOpenMemberTaskModal, onEditTask, }: TasksScreenProps) {
  const { tasks, completeTaskWithUndo, toggleTaskCompletion, deleteTask, memberTrackingTasks, toggleMemberTaskStatus, } = useCircleData();
  const uncompletedTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);
  const [taskView, setTaskView] = useState<'management' | 'members'>('management');
  const [expandedTaskId, setExpandedTaskId] = useState<string | null>(null);
  

  return (
    <div className="space-y-4">
      <section className="rounded-[28px] border border-zinc-200 bg-white p-5 shadow-[var(--shadow-soft)] sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 text-[10px] uppercase tracking-[0.24em] text-[color:var(--color-text-secondary)]">タスク運営</div>
            <h2 className="text-lg font-semibold text-[color:var(--color-text-primary)]">進行中のタスク管理</h2>
            <p className="mt-1 text-sm text-[color:var(--color-text-secondary)]">チェックを入れるだけで完了一覧に移動します。</p>
          </div>
          <button
            onClick={
              taskView === 'management'
              ? onOpenTaskModal
              : onOpenMemberTaskModal
            }
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[16px] bg-[color:var(--color-primary-strong)] px-4 py-2 text-xs font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[color:var(--color-primary)]"
          >
            <PlusCircle className="h-4 w-4" /> 
            {taskView === 'management'
            ? '運営タスク追加'
            : '部員対応タスク追加'}
          </button>
        </div>
      </section>

      <div className="mb-6 inline-flex rounded-2xl border border-zinc-200 bg-zinc-100 p-1">
        <button
          type="button"
          onClick={() => setTaskView('management')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
            taskView === 'management'
              ? 'bg-white text-hojicha-900 shadow-sm'
              : 'text-zinc-500 hover:text-zinc-900'
          }`}
        >
          運営タスク
        </button>

        <button
          type="button"
          onClick={() => setTaskView('members')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
            taskView === 'members'
              ? 'bg-white text-hojicha-900 shadow-sm'
              : 'text-zinc-500 hover:text-zinc-900'
          }`}
        >
          部員対応管理
        </button>
      </div>

      {taskView === 'management' && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="rounded-[20px] border border-zinc-200 bg-white p-5 shadow-[var(--shadow-soft)]">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--color-text-secondary)]">未完了</p>
              <h3 className="text-lg font-semibold text-[color:var(--color-text-primary)]">{uncompletedTasks.length} 件</h3>
            </div>
            <div className="rounded-2xl bg-[color:var(--color-primary-soft)] p-2 text-[color:var(--color-primary-strong)]">
              <CheckSquare className="h-5 w-5" />
            </div>
          </div>
          <div className="space-y-3">
            {uncompletedTasks.length > 0 ? (
              uncompletedTasks.map((task) => (
                <div key={task.id} className="rounded-[20px] border border-zinc-100 bg-[color:var(--color-surface)] p-4 shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition duration-200 hover:-translate-y-0.5 hover:border-[color:var(--color-primary-soft)]">
                  <div className="flex items-start gap-3">
                    <div className={`mt-1 h-full min-h-14 w-1.5 shrink-0 rounded-full ${task.color === 'rose' ? 'bg-[#F6A08A]' : task.color === 'blue' ? 'bg-[#7FB8DA]' : task.color === 'emerald' ? 'bg-[#8CC9A4]' : task.color === 'violet' ? 'bg-[#B39AD8]' : task.color === 'slate' ? 'bg-[#8E9B97]' : 'bg-[color:var(--color-accent)]'}`} />
                    <div className="flex-1">
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-[color:var(--color-text-primary)]">{task.title}</p>
                          <p className="mt-1 text-[11px] text-[color:var(--color-text-secondary)]">{task.assignee ? `担当: ${task.assignee}` : '担当未設定'}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onEditTask(task)}
                            className="rounded-[14px] border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-600 transition hover:border-[color:var(--color-primary)] hover:text-[color:var(--color-primary-strong)]"
                          >
                            編集
                          </button>

                          <button
                            type="button"
                            onClick={() => completeTaskWithUndo(task.id)}
                            className="flex h-10 w-10 items-center justify-center rounded-[14px] border border-zinc-200 bg-[color:var(--color-primary-soft)] text-[color:var(--color-primary-strong)] transition duration-200 hover:scale-105 hover:bg-[color:var(--color-primary)] hover:text-white"
                          >
                            ✓
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 text-[11px] text-[color:var(--color-text-secondary)]">
                        {task.dueDate && <span>期限: {task.dueDate.replace(/2026-/, '').replace(/-/g, '/')}</span>}
                        <span>優先度: {task.priority === 'high' ? '高' : task.priority === 'medium' ? '中' : '低'}</span>
                        <span className="rounded-full bg-zinc-100 px-2 py-1 text-zinc-600">{task.category}</span>
                        {task.color && (
                          <span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${task.color === 'rose' ? 'bg-[#FDE8DF] text-[#C96F4A]' : task.color === 'blue' ? 'bg-[#EAF4FB] text-[#4A7898]' : task.color === 'emerald' ? 'bg-[#EAF8EF] text-[#4C845D]' : task.color === 'violet' ? 'bg-[#F1EBFA] text-[#6D5A8F]' : task.color === 'slate' ? 'bg-[#EFF2F0] text-[#64716D]' : 'bg-[#FFF2EB] text-[#B86B45]'}`}>
                            {task.color === 'rose' ? 'ローズ' : task.color === 'blue' ? 'ブルー' : task.color === 'emerald' ? 'エメラルド' : task.color === 'violet' ? 'バイオレット' : task.color === 'slate' ? 'スレート' : 'アンバー'}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-zinc-500">未完了タスクはありません。タスクを追加してみましょう。</p>
            )}
          </div>
        </section>

        <section className="rounded-[20px] border border-zinc-200 bg-white p-5 shadow-[var(--shadow-soft)]">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--color-text-secondary)]">完了済み</p>
              <h3 className="text-lg font-semibold text-[color:var(--color-text-primary)]">{completedTasks.length} 件</h3>
            </div>
            <span className="rounded-full bg-[color:var(--color-primary-soft)] px-3 py-1 text-sm font-semibold text-[color:var(--color-primary-strong)]">完了</span>
          </div>
          <div className="space-y-3">
            {completedTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-start justify-between gap-3 rounded-[20px] border border-zinc-100 bg-zinc-50 p-4 transition duration-200 hover:bg-zinc-100"
              >
                <div className="flex-1">
                  <p className="font-semibold text-zinc-700 line-through">
                    {task.title}
                  </p>

                  <p className="mt-1 text-[11px] text-[color:var(--color-text-secondary)]">
                    {task.assignee || '担当未設定'}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleTaskCompletion(task.id)}
                    className="rounded-[14px] border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-600 transition hover:border-[color:var(--color-primary)] hover:text-[color:var(--color-primary-strong)]"
                  >
                    未完了に戻す
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteTask(task.id)}
                    className="rounded-[14px] p-2 text-zinc-400 transition duration-200 hover:scale-105 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      )}

      {taskView === 'members' && (
        <div className="space-y-4">
          {memberTrackingTasks.map((task) => {
            const completedCount = task.members.filter(
              (member) => member.completed
            ).length;

            const progress =
              task.members.length === 0
                ? 0
                : Math.round(
                    (completedCount / task.members.length) * 100
                  );

            const isExpanded = expandedTaskId === task.id;

            return (
              <section
                key={task.id}
                className="overflow-hidden rounded-[24px] border border-zinc-200 bg-white shadow-[var(--shadow-soft)]"
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpandedTaskId(isExpanded ? null : task.id)
                  }
                  className="w-full p-5 text-left transition hover:bg-zinc-50 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--color-text-secondary)]">
                        {task.category}
                      </p>

                      <h3 className="mt-2 text-lg font-semibold text-[color:var(--color-text-primary)]">
                        {task.title}
                      </h3>

                      {task.description && (
                        <p className="mt-1 text-sm text-[color:var(--color-text-secondary)]">
                          {task.description}
                        </p>
                      )}
                    </div>

                    <span className="text-xl text-zinc-400">
                      {isExpanded ? '−' : '＋'}
                    </span>
                  </div>

                  <div className="mt-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-[color:var(--color-text-primary)]">
                        {completedCount}/{task.members.length}人 完了
                      </p>

                      {task.dueDate && (
                        <p className="mt-1 text-xs text-[color:var(--color-text-secondary)]">
                          期限：{task.dueDate.replace(/2026-/, '').replace(/-/g, '/')}
                        </p>
                      )}
                    </div>

                    <p className="text-sm font-semibold text-[color:var(--color-primary-strong)]">
                      {progress}%
                    </p>
                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-zinc-100">
                    <div
                      className="h-full rounded-full bg-[color:var(--color-primary)] transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-zinc-100 px-5 pb-5 sm:px-6 sm:pb-6">
                    <div className="divide-y divide-zinc-100">
                      {task.members.map((member) => (
                        <button
                          key={member.memberId}
                          type="button"
                          onClick={() =>
                            toggleMemberTaskStatus(
                              task.id,
                              member.memberId
                            )
                          }
                          className="flex w-full items-center justify-between gap-4 py-4 text-left"
                        >
                          <span className="text-sm font-medium text-[color:var(--color-text-primary)]">
                            {member.memberName}
                          </span>

                          <span
                            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                              member.completed
                                ? 'bg-[color:var(--color-primary-soft)] text-[color:var(--color-primary-strong)]'
                                : 'bg-zinc-100 text-zinc-500'
                            }`}
                          >
                            {member.completed ? '完了' : '未完了'}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
