import React, {useState} from 'react';
import { useCircleData } from '../context/CircleDataContext';
import { Calendar, PlusCircle, ChevronRight, Clock, List, MapPin, Trash2 } from 'lucide-react';

interface EventsScreenProps {
  onOpenEventModal: () => void;
}

export default function EventsScreen({ onOpenEventModal }: EventsScreenProps) {
  const { events, deleteEvent, setSelectedEvent } = useCircleData();
  const simulationDate = new Date('2026-06-23');
  const [currentMonth, setCurrentMonth] = useState(
    new Date(simulationDate.getFullYear(), simulationDate.getMonth(), 1)
  );
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);

  const startDay = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();

  const calendarDays = Array.from({ length: startDay + daysInMonth }, (_, index) => {
    if (index < startDay) {
      return null;
    }

    return index - startDay + 1;
  });

  const formatDateLabel = (dateString: string) =>
    dateString.replace(/^\d{4}-/, '').replace(/-/g, '/');

  const formatDateHeading = (dateString: string) => {
    const date = new Date(`${dateString}T00:00:00`);
    return new Intl.DateTimeFormat('ja-JP', {
      month: 'numeric',
      day: 'numeric',
      weekday: 'short',
    }).format(date);
  };

  const getEventDateRange = (event: (typeof events)[number]) => {
    const startDate = event.startDate || event.date;
    const endDate = event.endDate || event.startDate || event.date;
    return {
      startDate,
      endDate,
      isMultiDay: Boolean(event.startDate && event.endDate && event.startDate !== event.endDate),
    };
  };

  const getEventDateDisplay = (event: (typeof events)[number]) => {
    const { startDate, endDate, isMultiDay } = getEventDateRange(event);
    if (isMultiDay) {
      return `${formatDateLabel(startDate)}〜${formatDateLabel(endDate)}`;
    }
    return formatDateLabel(startDate);
  };

  const getEventSortKey = (event: (typeof events)[number]) => getEventDateRange(event).startDate;

  const sortedEvents = [...events].sort((a, b) => {
    const aKey = getEventSortKey(a);
    const bKey = getEventSortKey(b);
    if (aKey !== bKey) {
      return aKey.localeCompare(bKey);
    }
    return a.time.localeCompare(b.time);
  });

  const groupedEvents = sortedEvents.reduce<Record<string, (typeof events)[number][]>>((acc, event) => {
    const key = getEventSortKey(event);
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(event);
    return acc;
  }, {});

  const groupedDateKeys = Object.keys(groupedEvents).sort();

  const renderEventCard = (event: (typeof events)[number], compact = false) => {
    const { startDate } = getEventDateRange(event);
    const eventDate = new Date(`${startDate}T00:00:00`);
    const isUpcoming = eventDate >= simulationDate;
    const dateLabel = getEventDateDisplay(event);

    return (
      <article
        className={`rounded-[20px] border p-4 shadow-[var(--shadow-soft)] transition duration-200 hover:-translate-y-0.5 ${
          isUpcoming ? 'border-zinc-200 bg-[color:var(--color-surface)]' : 'border-zinc-200/60 bg-zinc-50 opacity-90'
        }`}
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <span
            className={`rounded-full border px-2 py-1 text-[10px] font-semibold ${
              isUpcoming
                ? 'border-[color:var(--color-primary-soft)] bg-[color:var(--color-primary-soft)] text-[color:var(--color-primary-strong)]'
                : 'border-zinc-200 bg-zinc-100 text-zinc-500'
            }`}
          >
            {event.category}
          </span>
          <button
            onClick={() => deleteEvent(event.id)}
            className="rounded-[14px] p-2 text-zinc-400 transition duration-200 hover:scale-105 hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
        <button onClick={() => setSelectedEvent(event)} className="w-full text-left">
          <h3 className="mb-2 truncate text-base font-semibold text-[color:var(--color-text-primary)]">{event.title}</h3>
          <div className="space-y-2 text-[11px] text-[color:var(--color-text-secondary)]">
            <p className="flex items-center gap-2">
              <Clock className="h-4 w-4" /> {dateLabel} • {event.time}
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> {event.location || '未定'}
            </p>
            {event.description && <p className="rounded-3xl bg-zinc-100 p-3">{event.description}</p>}
          </div>
        </button>
        <div className="mt-4 flex items-center justify-between text-[11px] text-zinc-500">
          <span>{isUpcoming ? '予定' : '過去の予定'}</span>
          <button
            onClick={() => setSelectedEvent(event)}
            className="flex items-center gap-1 font-semibold text-[color:var(--color-primary-strong)] transition duration-200 hover:text-[color:var(--color-primary)]"
          >
            詳細を見る <ChevronRight className="h-3 w-3" />
          </button>
        </div>
        {compact && (
          <div className="mt-3 text-[10px] text-zinc-400">
            {getEventDateRange(event).isMultiDay ? '期間イベント' : '単日イベント'}
          </div>
        )}
      </article>
    );
  };

  return (
    <div className="space-y-4">
      <section className="rounded-[28px] border border-zinc-200 bg-white p-5 shadow-[var(--shadow-soft)] sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 text-[10px] uppercase tracking-[0.24em] text-[color:var(--color-text-secondary)]">イベント管理</div>
            <h2 className="text-lg font-semibold text-[color:var(--color-text-primary)]">イベント予定</h2>
            <p className="mt-1 text-sm text-[color:var(--color-text-secondary)]">
              カレンダー表示と一覧表示を切り替えて確認できます。
            </p>
          </div>
          <button
            onClick={onOpenEventModal}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[16px] bg-[color:var(--color-primary-strong)] px-4 py-2 text-xs font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[color:var(--color-primary)]"
          >
            <PlusCircle className="h-4 w-4" /> 新規イベント登録
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setViewMode('calendar')}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold transition duration-200 ${
              viewMode === 'calendar'
                ? 'bg-[color:var(--color-primary-strong)] text-white shadow-[var(--shadow-soft)]'
                : 'bg-[color:var(--color-primary-soft)] text-[color:var(--color-primary-strong)] hover:bg-[color:var(--color-primary)] hover:text-white'
            }`}
          >
            <Calendar className="h-4 w-4" /> カレンダー
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold transition duration-200 ${
              viewMode === 'list'
                ? 'bg-[color:var(--color-primary-strong)] text-white shadow-[var(--shadow-soft)]'
                : 'bg-[color:var(--color-primary-soft)] text-[color:var(--color-primary-strong)] hover:bg-[color:var(--color-primary)] hover:text-white'
            }`}
          >
            <List className="h-4 w-4" /> リスト
          </button>
        </div>
      </section>

      {viewMode === 'calendar' ? (
        <div className="space-y-4">
          <div className="overflow-hidden rounded-[28px] border border-zinc-200 bg-white shadow-[var(--shadow-soft)]">
            <div className="grid grid-cols-7 border-b border-zinc-200 bg-[color:var(--color-primary-soft)]/70">
              {['日', '月', '火', '水', '木', '金', '土'].map((dayName) => (
                <div key={dayName} className="py-3 text-center text-xs font-semibold text-[color:var(--color-text-secondary)]">
                  {dayName}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7">
              {calendarDays.map((day, index) => {
                if (day === null) {
                  return (
                    <div
                      key={`empty-${index}`}
                      className="min-h-28 border-b border-r border-zinc-100 bg-[color:var(--color-apple-bg)]/70"
                    />
                  );
                }

                const dateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

                const dayEvents = events.filter((event) => {
                  const start = event.startDate || event.date;
                  const end = event.endDate || event.startDate || event.date;
                  const current = new Date(`${dateString}T00:00:00`);
                  const startDate = new Date(`${start}T00:00:00`);
                  const endDate = new Date(`${end}T00:00:00`);
                  return current >= startDate && current <= endDate;
                });

                const isToday =
                  year === simulationDate.getFullYear() &&
                  month === simulationDate.getMonth() &&
                  day === simulationDate.getDate();

                return (
                  <div key={dateString} className="min-h-28 border-b border-r border-zinc-100 p-2">
                    <div
                      className={`mb-2 flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                        isToday ? 'bg-[color:var(--color-primary-strong)] text-white' : 'text-[color:var(--color-text-primary)]'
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
                          className="block w-full truncate rounded-[12px] bg-[color:var(--color-primary-soft)] px-2 py-1 text-left text-[10px] font-medium text-[color:var(--color-primary-strong)] transition duration-200 hover:scale-[1.01] hover:bg-[color:var(--color-primary)] hover:text-white"
                        >
                          {event.startDate && event.endDate && event.startDate !== event.endDate ? '◷ ' : ''}
                          {event.title}
                        </button>
                      ))}

                      {dayEvents.length > 2 && (
                        <p className="text-[10px] text-zinc-400">ほか {dayEvents.length - 2}件</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={() =>
                setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))
              }
              className="min-h-[44px] rounded-[14px] border border-zinc-200 bg-white px-3 py-2 text-[color:var(--color-text-primary)] transition duration-200 hover:bg-zinc-50"
            >
              ←
            </button>

            <h2 className="text-xl font-bold">
              {currentMonth.getFullYear()}年{currentMonth.getMonth() + 1}月
            </h2>

            <button
              onClick={() =>
                setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))
              }
              className="min-h-[44px] rounded-[14px] border border-zinc-200 bg-white px-3 py-2 text-[color:var(--color-text-primary)] transition duration-200 hover:bg-zinc-50"
            >
              →
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {events.length > 0 ? (
              events.map((event) => <div key={event.id}>{renderEventCard(event)}</div>)
            ) : (
              <div className="col-span-full rounded-[20px] border border-zinc-200 bg-white p-8 text-center text-[color:var(--color-text-secondary)] shadow-[var(--shadow-soft)]">
                登録されているイベント予定はありません。
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {groupedDateKeys.length > 0 ? (
            groupedDateKeys.map((dateKey) => (
              <section key={dateKey} className="rounded-[28px] border border-zinc-200 bg-white p-4 shadow-[var(--shadow-soft)] sm:p-5">
                <div className="mb-4 flex items-center gap-2 border-b border-zinc-100 pb-3">
                  <div className="rounded-full bg-[color:var(--color-primary-soft)] px-2.5 py-1 text-[11px] font-semibold text-[color:var(--color-primary-strong)]">
                    {formatDateHeading(dateKey)}
                  </div>
                  <span className="text-sm text-[color:var(--color-text-secondary)]">{groupedEvents[dateKey].length}件</span>
                </div>
                <div className="space-y-3">
                  {groupedEvents[dateKey].map((event) => (
                    <div key={event.id}>{renderEventCard(event, true)}</div>
                  ))}
                </div>
              </section>
            ))
          ) : (
            <div className="rounded-[20px] border border-zinc-200 bg-white p-8 text-center text-[color:var(--color-text-secondary)] shadow-[var(--shadow-soft)]">
              登録されているイベント予定はありません。
            </div>
          )}
        </div>
      )}
    </div>
  );
}
