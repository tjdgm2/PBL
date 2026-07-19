import React from 'react';
import { useCircleData } from '../context/CircleDataContext';
import { CheckSquare, PlusCircle, Trash2 } from 'lucide-react';

interface TasksScreenProps {
  onOpenTaskModal: () => void;
}

export default function TasksScreen({ onOpenTaskModal }: TasksScreenProps) {
  const { tasks, toggleTaskCompletion, deleteTask } = useCircleData();
  const uncompletedTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);

  return (
    <div className="space-y-4">
      <section className="rounded-3xl bg-white border border-zinc-200 p-5 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.24em] text-zinc-400 mb-2">タスク運営</div>
            <h2 className="text-lg font-semibold text-zinc-900">進行中のタスク管理</h2>
            <p className="text-sm text-zinc-600 mt-1">チェックを入れるだけで完了一覧に移動します。</p>
          </div>
          <button onClick={onOpenTaskModal} className="inline-flex items-center gap-2 rounded-2xl bg-[#15321B] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1C4929]">
            <PlusCircle className="w-4 h-4" /> 新規タスク追加
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="rounded-3xl bg-white border border-zinc-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-400">未完了</p>
              <h3 className="text-lg font-semibold text-zinc-900">{uncompletedTasks.length} 件</h3>
            </div>
            <CheckSquare className="w-5 h-5 text-hojicha-700" />
          </div>
          <div className="space-y-3">
            {uncompletedTasks.length > 0 ? (
              uncompletedTasks.map((task) => (
                <div key={task.id} className="rounded-3xl border border-zinc-100 p-4 hover:border-hojicha-200 transition">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div>
                      <p className="font-semibold text-zinc-900">{task.title}</p>
                      <p className="text-[11px] text-zinc-500 mt-1">{task.assignee ? `担当: ${task.assignee}` : '担当未設定'}</p>
                    </div>
                    <button onClick={() => toggleTaskCompletion(task.id)} className="h-9 w-9 rounded-2xl border border-zinc-200 text-hojicha-900 transition hover:bg-hojicha-50">
                      ✓
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2 text-[11px] text-zinc-500">
                    {task.dueDate && <span>期限: {task.dueDate.replace(/2026-/, '').replace(/-/g, '/')}</span>}
                    <span>優先度: {task.priority === 'high' ? '高' : task.priority === 'medium' ? '中' : '低'}</span>
                    <span className="rounded-full bg-zinc-100 px-2 py-1 text-zinc-600">{task.category}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-zinc-500">未完了タスクはありません。タスクを追加してみましょう。</p>
            )}
          </div>
        </section>

        <section className="rounded-3xl bg-white border border-zinc-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-400">完了済み</p>
              <h3 className="text-lg font-semibold text-zinc-900">{completedTasks.length} 件</h3>
            </div>
            <span className="text-sm font-semibold text-emerald-700 bg-emerald-50 rounded-full px-3 py-1">完了</span>
          </div>
          <div className="space-y-3">
            {completedTasks.length > 0 ? (
              completedTasks.map((task) => (
                <div key={task.id} className="rounded-3xl border border-zinc-100 bg-zinc-50 p-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-zinc-700 line-through">{task.title}</p>
                    <p className="text-[11px] text-zinc-500 mt-1">{task.assignee || '担当未設定'}</p>
                  </div>
                  <button onClick={() => deleteTask(task.id)} className="p-2 rounded-2xl text-zinc-400 hover:text-red-600 hover:bg-red-50 transition">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            ) : (
              <p className="text-sm text-zinc-500">完了済みのタスクはまだありません。</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
