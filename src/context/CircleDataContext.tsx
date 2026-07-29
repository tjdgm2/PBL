import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AppViewMode,
  CircleEvent,
  CircleSettings,
  CircleTask,
  createCircleEvent,
  createCircleTask,
  MemberTrackingTask,
} from '../models/circle';
import {
  DEFAULT_CIRCLE_SETTINGS,
  DEFAULT_EVENTS,
  DEFAULT_TASKS,
  DEFAULT_MEMBER_TRACKING_TASKS,
} from '../data/defaultData';

export interface CircleMember {
  id: string;
  name: string;
  role: string;
  department: string;
  emoji: string;
}

const DEFAULT_MEMBERS: CircleMember[] = [
  {
    id: 'member-1',
    name: '田中 誠',
    role: '代表・機材統括',
    department: '工学部3年',
    emoji: '田',
  },
  {
    id: 'member-2',
    name: '山田 花子',
    role: '副代表・企画運営',
    department: '文学部3年',
    emoji: '山',
  },
  {
    id: 'member-3',
    name: '佐藤 健',
    role: '会計監事',
    department: '経済学部2年',
    emoji: '佐',
  },
  {
    id: 'member-4',
    name: '鈴木 彩音',
    role: '広報・SNS運用',
    department: '教養学部2年',
    emoji: '鈴',
  },
];

interface CircleDataContextValue {
  settings: CircleSettings;
  updateSettings: (next: CircleSettings) => void;
  events: CircleEvent[];
  addEvent: (event: Omit<CircleEvent, 'id'>) => void;
  updateEvent: (eventId: string, next: Omit<CircleEvent, 'id'>) => void;
  deleteEvent: (eventId: string) => void;
  setEvents: React.Dispatch<React.SetStateAction<CircleEvent[]>>;
  tasks: CircleTask[];
  addTask: (task: Omit<CircleTask, 'id' | 'completed'>) => void;
  toggleTaskCompletion: (taskId: string) => void;
  completeTaskWithUndo: (taskId: string) => void;
  undoTaskCompletion: () => void;
  pendingUndoTaskId: string | null;
  deleteTask: (taskId: string) => void;
  setTasks: React.Dispatch<React.SetStateAction<CircleTask[]>>;
  viewMode: AppViewMode;
  hasRegisteredCircle: boolean;
  completeCircleRegistration: (settings: CircleSettings) => void;
  setViewMode: React.Dispatch<React.SetStateAction<AppViewMode>>;
  selectedEvent: CircleEvent | null;
  setSelectedEvent: React.Dispatch<React.SetStateAction<CircleEvent | null>>;
  resetData: () => void;
  setMemberTrackingTasks: React.Dispatch<React.SetStateAction<MemberTrackingTask[]>>;
  memberTrackingTasks: MemberTrackingTask[];
  toggleMemberTaskStatus: (taskId: string,memberId: string) => void;
  addMemberTrackingTask: ( task: Omit<MemberTrackingTask, 'id'>) => void;
  members: CircleMember[]; setMembers: React.Dispatch<React.SetStateAction<CircleMember[]>>;
  updateTask: ( taskId: string, next: Omit<CircleTask, 'id' | 'completed'>) => void;

}

const CircleDataContext = createContext<CircleDataContextValue | null>(null);

const STORAGE_KEYS = {
  settings: 'hojicha_settings',
  events: 'hojicha_events',
  tasks: 'hojicha_tasks',
};



function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') {
    return fallback;
  }
  const saved = window.localStorage.getItem(key);
  if (!saved) return fallback;
  try {
    return JSON.parse(saved) as T;
  } catch {
    return fallback;
  }
}

export function CircleDataProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<CircleSettings>(() => {
    const savedSettings = 
    window.localStorage.getItem('circla_settings');
    if (savedSettings) {
      try {
        return JSON.parse(savedSettings) as CircleSettings;
      } catch {
        window.localStorage.removeItem('circla_settings');
      }
    }

    return DEFAULT_CIRCLE_SETTINGS;

  });
  const toggleMemberTaskStatus = (
    taskId: string,
    memberId: string
  ) => {
    setMemberTrackingTasks((currentTasks) =>
      currentTasks.map((task) => {
        if (task.id !== taskId) {
          return task;
        }

        return {
          ...task,
          members: task.members.map((member) =>
            member.memberId === memberId
              ? {
                  ...member,
                  completed: !member.completed,
                }
              : member
          ),
        };
      })
    );
  };
    
  const [events, setEvents] = useState<CircleEvent[]>(() => loadFromStorage(STORAGE_KEYS.events, DEFAULT_EVENTS));
  const [tasks, setTasks] = useState<CircleTask[]>(() => loadFromStorage(STORAGE_KEYS.tasks, DEFAULT_TASKS));
  const [memberTrackingTasks, setMemberTrackingTasks] = useState<MemberTrackingTask[]>(DEFAULT_MEMBER_TRACKING_TASKS);
  const [pendingUndoTaskId, setPendingUndoTaskId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<AppViewMode>('list');
  const [selectedEvent, setSelectedEvent] = useState<CircleEvent | null>(null);
  const [hasRegisteredCircle, setHasRegisteredCircle] = useState<boolean>(() => {
  return window.localStorage.getItem('circla_circle_registered') === 'true';
});
  const [members, setMembers] = useState<CircleMember[]>(DEFAULT_MEMBERS);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.events, JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(tasks));
  }, [tasks]);

  const updateSettings = (next: CircleSettings) => {
    setSettings(next);

    window.localStorage.setItem(
      'circla_settings',
      JSON.stringify(next)
    );
  };

  const addEvent = (event: Omit<CircleEvent, 'id'>) => {
    setEvents(prev => [...prev, createCircleEvent(event)].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
  };

  const updateEvent = (eventId: string, next: Omit<CircleEvent, 'id'>) => {
    setEvents(prev => prev.map((event) => event.id === eventId ? { ...event, ...next } : event).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
  };

  const deleteEvent = (eventId: string) => {
    setEvents(prev => prev.filter(event => event.id !== eventId));
    setSelectedEvent(prev => (prev?.id === eventId ? null : prev));
  };

  const addTask = (task: Omit<CircleTask, 'id' | 'completed'>) => {
    setTasks(prev => [createCircleTask(task), ...prev]);
  };

  const updateTask = (
    taskId: string,
    next: Omit<CircleTask, 'id' | 'completed'>
  ) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {
              ...task,
              ...next,
            }
          : task
      )
    );
  };

  const addMemberTrackingTask = (
    task: Omit<MemberTrackingTask, 'id'>
  ) => {
    const newTask: MemberTrackingTask = {
      ...task,
      id: `member-task-${Date.now()}`,
    };

    setMemberTrackingTasks((prev) => [
      newTask,
      ...prev,
    ]);
  };

  const toggleTaskCompletion = (taskId: string) => {
    setTasks(prev => prev.map(task => task.id === taskId ? { ...task, completed: !task.completed } : task));
  };

  const completeTaskWithUndo = (taskId: string) => {
    const task = tasks.find((item) => item.id === taskId);
    if (!task || task.completed) return;

    setTasks(prev => prev.map((item) => item.id === taskId ? { ...item, completed: true } : item));

    setPendingUndoTaskId(taskId);
    window.clearTimeout((window as Window & { __circlaUndoTimer?: number }).__circlaUndoTimer);
    (window as Window & { __circlaUndoTimer?: number }).__circlaUndoTimer = window.setTimeout(() => {
      setPendingUndoTaskId(null);
    }, 5000);
  };

  const undoTaskCompletion = () => {
    if (!pendingUndoTaskId) return;

    setTasks(prev => prev.map((task) => task.id === pendingUndoTaskId ? { ...task, completed: false } : task));
    setPendingUndoTaskId(null);
    window.clearTimeout((window as Window & { __circlaUndoTimer?: number }).__circlaUndoTimer);
  };

  const deleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  const completeCircleRegistration = (nextSettings: CircleSettings) => {
    setSettings(nextSettings);
    setHasRegisteredCircle(true);
    window.localStorage.setItem('circla_circle_registered', 'true');
    setViewMode('app');
  };
  const resetData = () => {
    window.localStorage.removeItem(STORAGE_KEYS.settings);
    window.localStorage.removeItem(STORAGE_KEYS.events);
    window.localStorage.removeItem(STORAGE_KEYS.tasks);
    setSettings(DEFAULT_CIRCLE_SETTINGS);
    setEvents(DEFAULT_EVENTS);
    setTasks(DEFAULT_TASKS);
    setSelectedEvent(null);
    setViewMode('app');
  };

  return (
    <CircleDataContext.Provider
      value={{
        settings,
        updateSettings,
        events,
        addEvent,
        updateEvent,
        deleteEvent,
        setEvents,
        members,
        setMembers,
        tasks,
        addTask,
        toggleTaskCompletion,
        completeTaskWithUndo,
        undoTaskCompletion,
        pendingUndoTaskId,
        deleteTask,
        setTasks,
        viewMode,
        setViewMode,
        selectedEvent,
        setSelectedEvent,
        hasRegisteredCircle,
        completeCircleRegistration,
        resetData,
        memberTrackingTasks,
        setMemberTrackingTasks,
        toggleMemberTaskStatus,
        addMemberTrackingTask,
        updateTask,
      }}
    >
      {children}
    </CircleDataContext.Provider>
  );
}

export function useCircleData() {
  const context = useContext(CircleDataContext);
  if (!context) {
    throw new Error('useCircleData must be used within CircleDataProvider');
  }
  return context;
}

