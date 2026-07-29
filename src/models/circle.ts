export type CircleEventCategory = '新歓' | '練習' | '会議' | 'ライブ' | '合宿' | 'その他';
export type CircleTaskCategory = '広報' | '会場' | '会計' | '機材' | '企画' | 'その他';
export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskColor = 'amber' | 'rose' | 'blue' | 'emerald' | 'violet' | 'slate';
export type UserFeedbackRating = 'good' | 'neutral' | 'bad';

export type CircleTab = 'home' | 'events' | 'tasks' | 'settings' | 'members';
export type PublicPreviewTab = 'overview' | 'schedule' | 'members' | 'gallery';
export type AppViewMode = 'list' | 'login' | 'register-circle' | 'app' | 'public' |'account';

export interface CircleEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  startDate?: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD
  time: string; // HH:MM
  location: string;
  category: CircleEventCategory;
  description?: string;
  attendeesCount?: number;
}

export interface CircleTask {
  id: string;
  title: string;
  completed: boolean;
  dueDate?: string; // YYYY-MM-DD
  assignee?: string;
  category: CircleTaskCategory;
  priority: TaskPriority;
  color?: TaskColor;
}

export interface CircleMember {
  id: string;
  name: string;
  role: string;
  department: string;
  emoji?: string;
}

export interface CircleSettings {
  name: string;
  university: string;
  category: string;
  memberCount: number;
  avatarEmoji: string;
  avatarImage?: string;
  tagline: string;
  foundedYear: number;

  isOfficial: boolean;
}

export interface UserFeedback {
  id: string;
  rating: UserFeedbackRating;
  comment: string;
  timestamp: string;
}

export function createCircleEvent(event: Omit<CircleEvent, 'id'>): CircleEvent {
  return {
    ...event,
    id: `event-${Date.now()}`,
  };
}

export function createCircleTask(task: Omit<CircleTask, 'id' | 'completed'>): CircleTask {
  return {
    ...task,
    id: `task-${Date.now()}`,
    completed: false,
  };
}

export function formatDateAsLabel(dateString: string, locale = 'ja-JP') {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) {
    return dateString;
  }

  return date.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    weekday: 'short',
  });
}

export function isUpcomingEvent(dateString: string, referenceDate = new Date('2026-06-23')) {
  return new Date(dateString).getTime() >= referenceDate.getTime();
}

export interface MemberTaskStatus {
  memberId: string;
  memberName: string;
  completed: boolean;
}

export interface MemberTrackingTask {
  id: string;
  title: string;
  dueDate?: string;
  description?: string;
  category: '支払い' | '出欠' | '提出物' | 'その他';
  members: MemberTaskStatus[];
}