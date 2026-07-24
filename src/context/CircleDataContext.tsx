import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AppViewMode,
  CircleEvent,
  CircleSettings,
  CircleTask,
  createCircleEvent,
  createCircleTask,
} from '../models/circle';
import {
  DEFAULT_CIRCLE_SETTINGS,
  DEFAULT_EVENTS,
  DEFAULT_TASKS,
} from '../data/defaultData';

interface CircleDataContextValue {
  settings: CircleSettings;
  updateSettings: (next: CircleSettings) => void;
  events: CircleEvent[];
  addEvent: (event: Omit<CircleEvent, 'id'>) => void;
  deleteEvent: (eventId: string) => void;
  setEvents: React.Dispatch<React.SetStateAction<CircleEvent[]>>;
  tasks: CircleTask[];
  addTask: (task: Omit<CircleTask, 'id' | 'completed'>) => void;
  toggleTaskCompletion: (taskId: string) => void;
  deleteTask: (taskId: string) => void;
  setTasks: React.Dispatch<React.SetStateAction<CircleTask[]>>;
  viewMode: AppViewMode;
  hasRegisteredCircle: boolean;
  completeCircleRegistration: (settings: CircleSettings) => void;
  setViewMode: React.Dispatch<React.SetStateAction<AppViewMode>>;
  selectedEvent: CircleEvent | null;
  setSelectedEvent: React.Dispatch<React.SetStateAction<CircleEvent | null>>;
  resetData: () => void;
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
  
  const [events, setEvents] = useState<CircleEvent[]>(() => loadFromStorage(STORAGE_KEYS.events, DEFAULT_EVENTS));
  const [tasks, setTasks] = useState<CircleTask[]>(() => loadFromStorage(STORAGE_KEYS.tasks, DEFAULT_TASKS));
  const [viewMode, setViewMode] = useState<AppViewMode>('list');
  const [selectedEvent, setSelectedEvent] = useState<CircleEvent | null>(null);
  const [hasRegisteredCircle, setHasRegisteredCircle] = useState<boolean>(() => {
  return window.localStorage.getItem('circla_circle_registered') === 'true';
});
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

  const deleteEvent = (eventId: string) => {
    setEvents(prev => prev.filter(event => event.id !== eventId));
    setSelectedEvent(prev => (prev?.id === eventId ? null : prev));
  };

  const addTask = (task: Omit<CircleTask, 'id' | 'completed'>) => {
    setTasks(prev => [createCircleTask(task), ...prev]);
  };

  const toggleTaskCompletion = (taskId: string) => {
    setTasks(prev => prev.map(task => task.id === taskId ? { ...task, completed: !task.completed } : task));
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
        deleteEvent,
        setEvents,
        tasks,
        addTask,
        toggleTaskCompletion,
        deleteTask,
        setTasks,
        viewMode,
        setViewMode,
        selectedEvent,
        setSelectedEvent,
        hasRegisteredCircle,
        completeCircleRegistration,
        resetData,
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
