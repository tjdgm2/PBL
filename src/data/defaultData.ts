import { CircleEvent, CircleTask, CircleSettings, MemberTrackingTask, } from '../models/circle';

export const DEFAULT_CIRCLE_SETTINGS: CircleSettings = {
  name: '軽音楽部',
  university: '東京大学',
  category: '音楽系公認サークル',
  memberCount: 42,
  avatarEmoji: '🎸',
  tagline: 'ジャンル不問！音楽を自由に愛するサークルです。週2回の練習 ＆ 年4回のライブ。',
  foundedYear: 2018,

  isOfficial: true,
};

export const DEFAULT_EVENTS: CircleEvent[] = [
  {
    id: 'event-1',
    title: '新歓BBQ',
    date: '2026-06-20',
    time: '12:00',
    location: '葛西臨海公園 バーベキュー広場',
    category: '新歓',
    description: '新入生大歓迎のバーベキューです！お肉、焼きそば、ドリンクをたくさん用意しています。途中参加・途中退出OK。',
    attendeesCount: 28
  },
  {
    id: 'event-2',
    title: '定例会議',
    date: '2026-06-25',
    time: '18:30',
    location: '学生会館 302会議室',
    category: '会議',
    description: '学園祭ライブに向けたバンド編成の発表、および機材レンタルの予算審議を行います。役員は出席必須です。',
    attendeesCount: 12
  },
  {
    id: 'event-3',
    title: '七夕学内ミニライブ',
    date: '2026-07-07',
    time: '16:00',
    location: '講堂前特設ステージ',
    category: 'ライブ',
    description: '新入生が初めてステージに立つ、アコースティックメインの短冊ライブです！アットホームな雰囲気で行います。',
    attendeesCount: 35
  }
];

export const DEFAULT_TASKS: CircleTask[] = [
  {
    id: 'task-1',
    title: 'ポスター印刷',
    completed: false,
    dueDate: '2026-06-24',
    assignee: '鈴木（広報）',
    category: '広報',
    priority: 'high',
    color: 'rose'
  },
  {
    id: 'task-2',
    title: '教室予約',
    completed: false,
    dueDate: '2026-06-26',
    assignee: '佐藤（副代表）',
    category: '会場',
    priority: 'medium',
    color: 'blue'
  },
  {
    id: 'task-3',
    title: 'BBQ精算・領収書まとめ',
    completed: true,
    dueDate: '2026-06-22',
    assignee: '高橋（会計）',
    category: '会計',
    priority: 'medium',
    color: 'amber'
  },
  {
    id: 'task-4',
    title: 'アンプの動作確認・メンテナンス',
    completed: false,
    dueDate: '2026-07-02',
    assignee: '田中（機材管理）',
    category: '機材',
    priority: 'low',
    color: 'emerald'
  }
];

export const DEFAULT_MEMBER_TRACKING_TASKS: MemberTrackingTask[] = [
  {
    id: 'member-task-1',
    title: '7月分の部費支払い',
    dueDate: '2026-07-31',
    description: '月額2,000円',
    category: '支払い',

    members: [
      {
        memberId: 'member-1',
        memberName: '田中 誠',
        completed: true,
      },
      {
        memberId: 'member-2',
        memberName: '山田 花子',
        completed: false,
      },
      {
        memberId: 'member-3',
        memberName: '佐藤 健',
        completed: true,
      },
      {
        memberId: 'member-4',
        memberName: '鈴木 彩音',
        completed: false,
      },
    ],
  },
];