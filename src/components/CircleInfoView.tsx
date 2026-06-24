import React, { useState } from 'react';
import { CircleSettings, CircleEvent } from '../types';
import { ArrowLeft, Edit2, Calendar, Users, Eye, MapPin, DollarSign, Award, Star, Globe, Instagram, Twitter, MessageCircle } from 'lucide-react';

interface CircleInfoViewProps {
  settings: CircleSettings;
  events: CircleEvent[];
  onBack: () => void;
  onEditSettings: () => void;
}

export default function CircleInfoView({ settings, events, onBack, onEditSettings }: CircleInfoViewProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'schedule' | 'members' | 'gallery'>('overview');

  // Filter events to show upcoming ones
  const upcomingEvents = events.filter(e => {
    const eventDate = new Date(e.date);
    const today = new Date('2026-06-23'); // Fixed simulation date
    return eventDate >= today;
  }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="min-h-screen bg-[#F7F7F5] pb-20 selection:bg-hojicha-200">
      {/* Simulation Banner */}
      <div className="bg-hojicha-900 text-white text-xs px-4 py-2 text-center font-medium flex items-center justify-center gap-2 border-b border-hojicha-800">
        <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span>【公開ページプレビュー】受験生や新入生に公開されるサークル紹介ページです。</span>
        <button 
          onClick={onBack}
          className="ml-4 bg-white/10 hover:bg-white/20 px-2 py-0.5 rounded text-[11px] border border-white/20 transition-all cursor-pointer"
        >
          管理画面に戻る
        </button>
      </div>

      {/* Global Header */}
      <nav className="bg-hojicha-900 h-13 flex items-center px-4 md:px-6 gap-3 sticky top-0 z-50 shadow-md">
        <button 
          onClick={onBack}
          className="flex items-center gap-1 text-white/80 hover:text-white text-xs bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-md border border-white/10 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>管理画面</span>
        </button>
        <span className="text-white/30 text-sm">|</span>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-white/90 rounded-tl-full rounded-br-full rounded-tr-sm rounded-bl-sm rotate-[-15deg]"></div>
          <span className="text-white font-semibold text-sm tracking-wider">ほうじ茶 Page</span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button 
            onClick={onEditSettings}
            className="bg-white text-hojicha-900 hover:bg-hojicha-50 text-xs px-3 py-1.5 rounded-md font-medium transition-all flex items-center gap-1 cursor-pointer"
          >
            <Edit2 className="w-3 h-3" />
            <span>基本情報を編集</span>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="bg-hojicha-900 pt-10 pb-0 px-4 md:px-0">
        <div className="max-w-4xl mx-auto">
          <div className="text-xs text-white/50 mb-4 flex items-center gap-1.5">
            <span>サークル一覧</span>
            <span>›</span>
            <span>{settings.category.includes('音楽') ? '音楽' : 'サークル'}</span>
            <span>›</span>
            <span className="text-white/80 font-medium">{settings.name}</span>
          </div>
          
          <div className="flex flex-col md:flex-row items-start gap-5 md:gap-6">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-3xl md:text-4xl shadow-inner shrink-0 select-none">
              {settings.avatarEmoji || '🎸'}
            </div>
            <div className="flex-1">
              <div className="text-[11px] text-white/60 tracking-widest font-semibold uppercase mb-1">
                {settings.university} • {settings.category}
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-tight">
                {settings.university} {settings.name}
              </h1>
              <p className="text-sm text-white/70 mb-4 leading-relaxed max-w-2xl font-light">
                {settings.tagline}
              </p>
              
              <div className="flex flex-wrap gap-2">
                <span className="text-[10px] md:text-xs font-medium px-2.5 py-0.5 rounded-full border border-white/30 text-white/90">
                  初心者歓迎
                </span>
                <span className="text-[10px] md:text-xs font-medium px-2.5 py-0.5 rounded-full border border-white/30 text-white/90">
                  他大・インカレ歓迎
                </span>
                <span className="text-[10px] md:text-xs font-medium px-2.5 py-0.5 rounded-full bg-white/10 text-white">
                  📍 {settings.university === '東京大学' ? '本郷・駒場' : 'キャンパス'}
                </span>
                <span className="text-[10px] md:text-xs font-medium px-2.5 py-0.5 rounded-full bg-white/10 text-white">
                  🔥 設立 {settings.foundedYear}年
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-2 mt-8 border-b border-white/10">
            {(['overview', 'schedule', 'members', 'gallery'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-3 text-xs md:text-sm font-medium transition-all relative border-b-2 cursor-pointer ${
                  activeTab === tab 
                    ? 'text-white border-white' 
                    : 'text-white/60 border-transparent hover:text-white/80'
                }`}
              >
                {tab === 'overview' && '概要'}
                {tab === 'schedule' && '活動スケジュール'}
                {tab === 'members' && 'メンバー'}
                {tab === 'gallery' && 'ギャラリー'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-4xl mx-auto px-4 md:px-0 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Main Info */}
        <div className="md:col-span-2 flex flex-col gap-6">
          
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <>
              {/* Quick KPI stats */}
              <div className="grid grid-cols-4 gap-px bg-hojicha-900/10 border border-hojicha-900/10 rounded-xl overflow-hidden bg-white shadow-notion">
                <div className="bg-white p-4 text-center">
                  <div className="text-[10px] text-gray-400 mb-1 font-medium">メンバー数</div>
                  <div className="text-xl font-bold text-hojicha-900">{settings.memberCount}</div>
                  <span className="text-[10px] text-gray-500">人</span>
                </div>
                <div className="bg-white p-4 text-center">
                  <div className="text-[10px] text-gray-400 mb-1 font-medium">設立年</div>
                  <div className="text-xl font-bold text-hojicha-900">{settings.foundedYear}</div>
                  <span className="text-[10px] text-gray-500">年</span>
                </div>
                <div className="bg-white p-4 text-center">
                  <div className="text-[10px] text-gray-400 mb-1 font-medium">活動頻度</div>
                  <div className="text-xl font-bold text-hojicha-900">週2</div>
                  <span className="text-[10px] text-gray-500">回</span>
                </div>
                <div className="bg-white p-4 text-center">
                  <div className="text-[10px] text-gray-400 mb-1 font-medium">年会費</div>
                  <div className="text-xl font-bold text-hojicha-900">5k</div>
                  <span className="text-[10px] text-gray-500">円</span>
                </div>
              </div>

              {/* About Us Card */}
              <div className="bg-white rounded-xl border border-gray-150 p-6 shadow-notion">
                <h3 className="text-xs font-semibold text-hojicha-900 tracking-wider uppercase mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-hojicha-700 rounded-full"></span>
                  サークルについて
                </h3>
                <div className="text-sm text-gray-600 space-y-4 leading-relaxed font-light">
                  <p>
                    {settings.university} {settings.name}の紹介ページへようこそ！
                    私たちは、学業やアルバイトと両立しながら、大好きな活動に全力で打ち込めるサークルです。
                  </p>
                  <p>
                    初心者でも安心して上達できる充実した機材・ノウハウがあり、先輩が丁寧にサポートするアットホームな雰囲気が自慢です。
                    週2回の集まり（練習・活動）を中心に、季節ごとのイベントや懇親会、合宿など楽しい行事もたくさん企画しています。
                  </p>
                  <p>
                    他大学からのインカレ参加者も在籍しており、学部や学年の垣根を越えて一生モノの仲間を見つけることができます！
                    少しでも興味を持ってくれた方は、ぜひお気軽に問い合わせ、または体験練習・新歓イベントにお越しください！
                  </p>
                </div>
              </div>

              {/* Latest News / Welcome Event */}
              <div className="bg-white rounded-xl border border-gray-150 p-6 shadow-notion">
                <h3 className="text-xs font-semibold text-hojicha-900 tracking-wider uppercase mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-hojicha-700 rounded-full"></span>
                  直近の新歓・体験イベント
                </h3>
                <div className="space-y-4">
                  {upcomingEvents.length > 0 ? (
                    upcomingEvents.slice(0, 2).map(event => (
                      <div key={event.id} className="p-4 bg-hojicha-50 rounded-lg border border-hojicha-100/50 flex flex-col md:flex-row md:items-center justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-semibold bg-hojicha-900 text-white px-2 py-0.5 rounded">
                              {event.category}
                            </span>
                            <span className="text-xs text-gray-500 font-medium">
                              {event.date.replace('2026-', '').replace('-', '/')}（{new Date(event.date).toLocaleDateString('ja-JP', {weekday: 'short'})}） {event.time}〜
                            </span>
                          </div>
                          <h4 className="text-sm font-semibold text-gray-800">{event.title}</h4>
                          <p className="text-xs text-gray-500 mt-1">{event.location}</p>
                        </div>
                        <button className="bg-hojicha-900 hover:bg-hojicha-800 text-white text-xs font-medium px-4 py-2 rounded-md transition-all self-start md:self-center cursor-pointer">
                          参加を希望する
                        </button>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-gray-400">現在、予定されている公開イベントはありません。</p>
                  )}
                </div>
              </div>
            </>
          )}

          {/* SCHEDULE TAB */}
          {activeTab === 'schedule' && (
            <div className="bg-white rounded-xl border border-gray-150 p-6 shadow-notion">
              <h3 className="text-xs font-semibold text-hojicha-900 tracking-wider uppercase mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-hojicha-700 rounded-full"></span>
                活動スケジュール
              </h3>
              <div className="divide-y divide-gray-100">
                {events.map((event) => {
                  const eventDate = new Date(event.date);
                  const isUpcoming = eventDate >= new Date('2026-06-23');
                  return (
                    <div key={event.id} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4">
                      <div className="w-16 text-center shrink-0">
                        <div className="text-[10px] font-medium text-gray-400 uppercase">
                          {eventDate.toLocaleDateString('ja-JP', { month: 'short' })}
                        </div>
                        <div className="text-2xl font-bold text-hojicha-900 line-height-1">
                          {eventDate.getDate()}
                        </div>
                        <div className="text-[10px] text-gray-500">
                          ({eventDate.toLocaleDateString('ja-JP', { weekday: 'short' })})
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-sm font-semibold text-gray-800">{event.title}</h4>
                          <span className={`text-[9px] font-medium px-1.5 py-0.5 rounded ${
                            isUpcoming ? 'bg-hojicha-100 text-hojicha-800' : 'bg-gray-100 text-gray-400'
                          }`}>
                            {event.category}
                          </span>
                        </div>
                        <div className="flex flex-col gap-0.5 text-xs text-gray-500">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                            <span>{event.location} • {event.time}</span>
                          </div>
                          {event.description && (
                            <p className="mt-2 text-gray-500 font-light leading-relaxed text-xs">
                              {event.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* MEMBERS TAB */}
          {activeTab === 'members' && (
            <div className="bg-white rounded-xl border border-gray-150 p-6 shadow-notion">
              <h3 className="text-xs font-semibold text-hojicha-900 tracking-wider uppercase mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-hojicha-700 rounded-full"></span>
                役員・メンバー紹介
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-hojicha-900 text-white flex items-center justify-center font-bold text-sm">田</div>
                  <div>
                    <div className="text-sm font-semibold text-gray-800">田中 誠</div>
                    <div className="text-xs text-gray-400">代表・3年生</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-hojicha-800 text-white flex items-center justify-center font-bold text-sm">山</div>
                  <div>
                    <div className="text-sm font-semibold text-gray-800">山田 花子</div>
                    <div className="text-xs text-gray-400">副代表・3年生</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-hojicha-700 text-white flex items-center justify-center font-bold text-sm">佐</div>
                  <div>
                    <div className="text-sm font-semibold text-gray-800">佐藤 健</div>
                    <div className="text-xs text-gray-400">会計・2年生</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-hojicha-600 text-white flex items-center justify-center font-bold text-sm">鈴</div>
                  <div>
                    <div className="text-sm font-semibold text-gray-800">鈴木 彩音</div>
                    <div className="text-xs text-gray-400">広報・2年生</div>
                  </div>
                </div>
                <div className="flex items-center justify-center p-3 border border-dashed border-gray-200 rounded-lg bg-gray-50/50 sm:col-span-2">
                  <span className="text-xs text-gray-400">＋ 他 {settings.memberCount - 4} 名のメンバーが在籍しています</span>
                </div>
              </div>
            </div>
          )}

          {/* GALLERY TAB */}
          {activeTab === 'gallery' && (
            <div className="bg-white rounded-xl border border-gray-150 p-6 shadow-notion">
              <h3 className="text-xs font-semibold text-hojicha-900 tracking-wider uppercase mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-hojicha-700 rounded-full"></span>
                活動ギャラリー
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="aspect-video bg-hojicha-50 rounded-lg border border-gray-100 flex items-center justify-center text-3xl select-none hover:bg-hojicha-100 transition-all cursor-pointer">🎸</div>
                <div className="aspect-video bg-hojicha-50 rounded-lg border border-gray-100 flex items-center justify-center text-3xl select-none hover:bg-hojicha-100 transition-all cursor-pointer">🥁</div>
                <div className="aspect-video bg-hojicha-50 rounded-lg border border-gray-100 flex items-center justify-center text-3xl select-none hover:bg-hojicha-100 transition-all cursor-pointer">🎤</div>
                <div className="aspect-video bg-hojicha-50 rounded-lg border border-gray-100 flex items-center justify-center text-3xl select-none hover:bg-hojicha-100 transition-all cursor-pointer">🎹</div>
                <div className="aspect-video bg-hojicha-50 rounded-lg border border-gray-100 flex items-center justify-center text-3xl select-none hover:bg-hojicha-100 transition-all cursor-pointer">✨</div>
                <div className="aspect-video bg-hojicha-50 rounded-lg border border-gray-100 flex items-center justify-center text-3xl select-none hover:bg-hojicha-100 transition-all cursor-pointer">🍻</div>
              </div>
            </div>
          )}

        </div>

        {/* Right 1 Column: Sidebar Info Widget */}
        <div className="flex flex-col gap-4">
          
          {/* Action Widget */}
          <div className="bg-white rounded-xl border border-gray-150 p-5 shadow-notion">
            <button className="w-full bg-hojicha-900 hover:bg-hojicha-800 text-white font-medium text-sm py-3 px-4 rounded-lg transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer mb-2.5">
              <Globe className="w-4 h-4" />
              <span>新歓に参加 / 体験を希望</span>
            </button>
            <button className="w-full bg-white hover:bg-hojicha-50 text-hojicha-900 border border-hojicha-200 font-medium text-sm py-2.5 px-4 rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer">
              <span>質問・問い合わせする</span>
            </button>
          </div>

          {/* Detailed Specifications Info Card */}
          <div className="bg-white rounded-xl border border-gray-150 overflow-hidden shadow-notion">
            <div className="bg-gray-50/50 px-4 py-3 border-b border-gray-100 text-[11px] font-semibold text-gray-500 tracking-wider uppercase">
              基本情報
            </div>
            <div className="divide-y divide-gray-100 text-xs px-4">
              <div className="py-2.5 flex justify-between gap-4">
                <span className="text-gray-400">カテゴリ</span>
                <span className="font-medium text-gray-700">{settings.category}</span>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <span className="text-gray-400">活動場所</span>
                <span className="font-medium text-gray-700">{settings.university === '東京大学' ? '駒場・本郷キャンパス' : '学内施設・学外スタジオ'}</span>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <span className="text-gray-400">活動頻度</span>
                <span className="font-medium text-gray-700">週 2回 (水・金曜)</span>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <span className="text-gray-400">年会費</span>
                <span className="font-medium text-gray-700">5,000 円 / 年</span>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <span className="text-gray-400">インカレ</span>
                <span className="font-medium text-gray-700">参加可能</span>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <span className="text-gray-400">初心者対応</span>
                <span className="font-medium text-hojicha-700">大歓迎！約5割が初心者スタート</span>
              </div>
            </div>
          </div>

          {/* Social Media Links Widget */}
          <div className="bg-white rounded-xl border border-gray-150 p-5 shadow-notion">
            <div className="text-[11px] font-semibold text-gray-400 tracking-wider uppercase mb-3">
              公式SNS
            </div>
            <div className="flex flex-col gap-2">
              <a href="#instagram" className="flex items-center gap-2.5 text-xs text-gray-600 hover:text-hojicha-900 transition-colors py-1">
                <Instagram className="w-4 h-4 text-pink-600" />
                <span className="font-medium">Instagram (@hojicha_test)</span>
              </a>
              <a href="#twitter" className="flex items-center gap-2.5 text-xs text-gray-600 hover:text-hojicha-900 transition-colors py-1">
                <Twitter className="w-4 h-4 text-sky-500" />
                <span className="font-medium">Twitter (@hojicha_test)</span>
              </a>
              <a href="#line" className="flex items-center gap-2.5 text-xs text-gray-600 hover:text-hojicha-900 transition-colors py-1">
                <MessageCircle className="w-4 h-4 text-emerald-500" />
                <span className="font-medium">公式LINE / オープンチャット</span>
              </a>
            </div>
          </div>

          {/* Built With Hojicha Promo */}
          <div className="bg-hojicha-50 border border-hojicha-100 rounded-xl p-4 text-center">
            <span className="text-[9px] text-gray-400 block mb-1">このページはサークル運営管理アプリ</span>
            <div className="text-xs font-bold text-hojicha-900 flex items-center justify-center gap-1.5 mb-1">
              <div className="w-3.5 h-3.5 bg-hojicha-900 rounded-tl-full rounded-br-full rounded-tr-sm rounded-bl-sm rotate-[-15deg]"></div>
              <span>ほうじ茶</span>
            </div>
            <span className="text-[9px] text-gray-400 block">を使って管理・作成されています。</span>
          </div>

        </div>

      </div>
    </div>
  );
}
