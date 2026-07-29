import React, {useState} from 'react';
import { useCircleData } from '../context/CircleDataContext';
import { Calendar, PlusCircle, ChevronRight, Clock, MapPin, Trash2 } from 'lucide-react';

interface EventsScreenProps {
  onOpenEventModal: () => void;
}

export default function EventsScreen({ onOpenEventModal }: EventsScreenProps) {
  const { events, deleteEvent, setSelectedEvent } = useCircleData();
  const simulationDate = new Date('2026-06-23');
  const [currentMonth, setCurrentMonth] = useState(
    new Date(simulationDate.getFullYear(), simulationDate.getMonth(), 1)
  );
  const year = currentMonth.getFullYear();
const month = currentMonth.getMonth();

const firstDayOfMonth = new Date(year, month, 1);
const lastDayOfMonth = new Date(year, month + 1, 0);

const startDay = firstDayOfMonth.getDay();
const daysInMonth = lastDayOfMonth.getDate();

const calendarDays = Array.from(
  { length: startDay + daysInMonth },
  (_, index) => {
    if (index < startDay) {
      return null;
    }

    return index - startDay + 1;
  }
);
  return (
    <div><div className="mb-6 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
  <div className="grid grid-cols-7 border-b border-zinc-200 bg-zinc-50">
    {['日', '月', '火', '水', '木', '金', '土'].map(
      (dayName) => (
        <div
          key={dayName}
          className="py-3 text-center text-xs font-semibold text-zinc-500"
        >
          {dayName}
        </div>
      )
    )}
  </div>

  <div className="grid grid-cols-7">
    {calendarDays.map((day, index) => {
      if (day === null) {
        return (
          <div
            key={`empty-${index}`}
            className="min-h-28 border-b border-r border-zinc-100 bg-zinc-50/50"
          />
        );
      }

      const dateString = `${year}-${String(month + 1).padStart(
        2,
        '0'
      )}-${String(day).padStart(2, '0')}`;

      const dayEvents = events.filter(
        (event) => event.startDate === dateString
      );

      const isToday =
        year === simulationDate.getFullYear() &&
        month === simulationDate.getMonth() &&
        day === simulationDate.getDate();

      return (
        <div
          key={dateString}
          className="min-h-28 border-b border-r border-zinc-100 p-2"
        >
          <div
            className={`mb-2 flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
              isToday
                ? 'bg-[#15321B] text-white'
                : 'text-zinc-700'
            }`}
          >
            {day}
          </div>

          <div className="space-y-1">
            {dayEvents.slice(0, 2).map((event) => (
              <button
                key={event.id}
                type="button"
                onClick={() => setSelectedEvent(event)}
                className="block w-full truncate rounded-lg bg-hojicha-50 px-2 py-1 text-left text-[10px] font-medium text-hojicha-900 hover:bg-hojicha-100"
              >
                {event.title}
              </button>
            ))}

            {dayEvents.length > 2 && (
              <p className="text-[10px] text-zinc-400">
                ほか {dayEvents.length - 2}件
              </p>
            )}
          </div>
        </div>
      );
    })}
  </div>
</div>
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={() =>
            setCurrentMonth(
              new Date(
                currentMonth.getFullYear(),
                currentMonth.getMonth() - 1,
                1
              )
            )
          }
          className="rounded-lg border px-3 py-2"
        >
          ←
        </button>

        <h2 className="text-xl font-bold">
          {currentMonth.getFullYear()}年
          {currentMonth.getMonth() + 1}月
        </h2>

        <button
          onClick={() =>
            setCurrentMonth(
              new Date(
                currentMonth.getFullYear(),
                currentMonth.getMonth() + 1,
                1
              )
            )
          }
          className="rounded-lg border px-3 py-2"
        >
          →
        </button>
      </div>
    <div className="space-y-4">
      <section className="rounded-3xl bg-white border border-zinc-200 p-5 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.24em] text-zinc-400 mb-2">イベント管理</div>
            <h2 className="text-lg font-semibold text-zinc-900">イベント予定一覧</h2>
            <p className="text-sm text-zinc-600 mt-1">登録済みのイベントは公開ページに自動同期されます。</p>
          </div>
          <button onClick={onOpenEventModal} className="inline-flex items-center gap-2 rounded-2xl bg-[#15321B] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1C4929]">
            <PlusCircle className="w-4 h-4" /> 新規イベント登録
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {events.length > 0 ? (
          events.map((event) => {
            const eventDate = new Date(event.startDate);
            const isUpcoming = eventDate >= simulationDate;
            return (
              <article key={event.id} className={`rounded-3xl border p-4 shadow-sm transition ${isUpcoming ? 'border-zinc-200 bg-white' : 'border-zinc-200/60 bg-zinc-50 opacity-90'}`}>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span className={`text-[10px] font-semibold px-2 py-1 rounded-full ${isUpcoming ? 'bg-hojicha-50 text-hojicha-800 border border-hojicha-100' : 'bg-zinc-100 text-zinc-500 border border-zinc-200'}`}>{event.category}</span>
                  <button onClick={() => deleteEvent(event.id)} className="p-2 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-2xl transition">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <button onClick={() => setSelectedEvent(event)} className="text-left w-full">
                  <h3 className="text-base font-semibold text-zinc-900 mb-2 truncate">{event.title}</h3>
                  <div className="space-y-2 text-[11px] text-zinc-500">
                    <p className="flex items-center gap-2"><Clock className="w-4 h-4" /> {event.startDate.replace(/2026-/, '').replace(/-/g, '/')} • {event.time}</p>
                    <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {event.location || '未定'}</p>
                    {event.description && <p className="rounded-3xl bg-zinc-100 p-3">{event.description}</p>}
                  </div>
                </button>
                <div className="mt-4 flex items-center justify-between text-[11px] text-zinc-500">
                  <span>{isUpcoming ? '予定' : '過去の予定'}</span>
                  <button onClick={() => setSelectedEvent(event)} className="flex items-center gap-1 text-hojicha-800 font-semibold hover:text-hojicha-900">
                    詳細を見る <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </article>
            );
          })
        ) : (
          <div className="col-span-full rounded-3xl bg-white border border-zinc-200 p-8 text-center text-zinc-500 shadow-sm">
            登録されているイベント予定はありません。
          </div>
        )}
      </div>
    </div>
  </div>
  );
}
