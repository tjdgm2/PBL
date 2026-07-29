export interface CircleEvent {
  id: string;
  title: string;
  startDate: string; // YYYY-MM-DD
  endDate: string;
  time: string; // HH:MM
  location: string;
  category: '新歓' | '練習' | '会議' | 'ライブ' | '合宿' | 'その他';
  description?: string;
  attendeesCount?: number;
}

export interface CircleTask {
  id: string;
  title: string;
  completed: boolean;
  dueDate?: string; // YYYY-MM-DD
  assignee?: string;
  category: '広報' | '会場' | '会計' | '機材' | '企画' | 'その他';
  priority: 'low' | 'medium' | 'high';
}

export interface CircleSettings {
  name: string;
  university: string;
  category: string;
  memberCount: number;
  avatarEmoji: string;
  tagline: string;
  foundedYear: number;
}

export interface UserFeedback {
  id: string;
  rating: 'good' | 'neutral' | 'bad';
  comment: string;
  timestamp: string;
}
