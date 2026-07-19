import React, { useState, useEffect } from 'react';
import { UserFeedback } from '../models/circle';
import { MessageSquare, Heart, Star, Sparkles, AlertCircle, RefreshCw, Send, CheckCircle } from 'lucide-react';

interface FeedbackPanelProps {
  onFeedbackAdded?: () => void;
}

export default function FeedbackPanel({ onFeedbackAdded }: FeedbackPanelProps) {
  const [rating, setRating] = useState<'good' | 'neutral' | 'bad'>('good');
  const [comment, setComment] = useState('');
  const [feedbacks, setFeedbacks] = useState<UserFeedback[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Load existing feedback
  useEffect(() => {
    const saved = localStorage.getItem('hojicha_user_feedbacks');
    if (saved) {
      try {
        setFeedbacks(JSON.parse(saved));
      } catch (e) {
        // Safe fallback
      }
    } else {
      // Add a couple of initial mock feedbacks to make the test board look populated
      const initialMock: UserFeedback[] = [
        {
          id: 'fb-mock-1',
          rating: 'good',
          comment: 'Notionみたいにシンプルで、大学生のサークルに丁度いい！今までLINEノートとGoogleカレンダー、スプレッドシートに散らばってた情報がこれ1つになるのは革命的。',
          timestamp: '2026/06/23 18:42'
        },
        {
          id: 'fb-mock-2',
          rating: 'neutral',
          comment: 'デザインが和風・シンプルで可愛い。新入生向けの公開募集ページが管理画面と連動して自動でできあがる機能が特に刺さります。メンバー集めが楽になりそう。',
          timestamp: '2026/06/23 20:15'
        }
      ];
      localStorage.setItem('hojicha_user_feedbacks', JSON.stringify(initialMock));
      setFeedbacks(initialMock);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    const newFeedback: UserFeedback = {
      id: `fb-${Date.now()}`,
      rating,
      comment: comment.trim(),
      timestamp: new Date().toLocaleString('ja-JP', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    const updated = [newFeedback, ...feedbacks];
    localStorage.setItem('hojicha_user_feedbacks', JSON.stringify(updated));
    setFeedbacks(updated);
    setComment('');
    setIsSubmitted(true);
    
    if (onFeedbackAdded) {
      onFeedbackAdded();
    }

    setTimeout(() => {
      setIsSubmitted(false);
    }, 4000);
  };

  const handleClear = () => {
    if (window.confirm('すべてのフィードバックをリセットしますか？')) {
      localStorage.removeItem('hojicha_user_feedbacks');
      setFeedbacks([]);
    }
  };

  // Compute percentages
  const totalCount = feedbacks.length;
  const goodCount = feedbacks.filter(f => f.rating === 'good').length;
  const neutralCount = feedbacks.filter(f => f.rating === 'neutral').length;
  const badCount = feedbacks.filter(f => f.rating === 'bad').length;

  const goodPercent = totalCount > 0 ? Math.round((goodCount / totalCount) * 100) : 0;
  const neutralPercent = totalCount > 0 ? Math.round((neutralCount / totalCount) * 100) : 0;
  const badPercent = totalCount > 0 ? Math.round((badCount / totalCount) * 100) : 0;

  return (
    <div className="bg-white rounded-xl border border-hojicha-200/60 overflow-hidden shadow-notion">
      <div className="bg-gradient-to-r from-hojicha-900 to-hojicha-800 p-4 text-white">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-hojicha-200 animate-pulse" />
          <h3 className="font-semibold text-sm tracking-wide">MVPユーザテスト検証パネル</h3>
        </div>
        <p className="text-[11px] text-white/70 mt-1">
          サークル運営情報を1か所で管理したい需要があるかを検証するための特設セクションです。ぜひ触ってご評価ください！
        </p>
      </div>

      <div className="p-5">
        {/* Analytics of feedback so far */}
        <div className="mb-5 p-3.5 bg-hojicha-50 rounded-lg border border-hojicha-100">
          <div className="text-[11px] font-semibold text-hojicha-900 uppercase tracking-wider mb-2.5 flex justify-between">
            <span>現在の需要・検証結果</span>
            <span className="text-gray-400">総評価数: {totalCount}件</span>
          </div>
          
          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span className="font-medium">😍 めっちゃ使いたい！ (必需品)</span>
                <span className="font-semibold text-hojicha-800">{goodPercent}% ({goodCount}票)</span>
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                <div className="bg-hojicha-700 h-full transition-all duration-500" style={{ width: `${goodPercent}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>🙂 あったら便利 (Nice-to-Have)</span>
                <span className="font-semibold text-gray-700">{neutralPercent}% ({neutralCount}票)</span>
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                <div className="bg-hojicha-500 h-full transition-all duration-500" style={{ width: `${neutralPercent}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>😕 不要・スプシで十分</span>
                <span className="font-semibold text-gray-600">{badPercent}% ({badCount}票)</span>
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                <div className="bg-gray-400 h-full transition-all duration-500" style={{ width: `${badPercent}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">
              1. このサークル運営ツール「ほうじ茶」を使いたいですか？
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setRating('good')}
                className={`py-2 px-1 text-xs font-medium rounded-lg border transition-all cursor-pointer text-center flex flex-col items-center justify-center gap-1 ${
                  rating === 'good'
                    ? 'bg-hojicha-100 border-hojicha-500 text-hojicha-900 shadow-sm'
                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span className="text-base">😍</span>
                <span>使いたい！</span>
              </button>
              
              <button
                type="button"
                onClick={() => setRating('neutral')}
                className={`py-2 px-1 text-xs font-medium rounded-lg border transition-all cursor-pointer text-center flex flex-col items-center justify-center gap-1 ${
                  rating === 'neutral'
                    ? 'bg-amber-50 border-amber-500/50 text-amber-900 shadow-sm'
                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span className="text-base">🙂</span>
                <span>あれば便利</span>
              </button>

              <button
                type="button"
                onClick={() => setRating('bad')}
                className={`py-2 px-1 text-xs font-medium rounded-lg border transition-all cursor-pointer text-center flex flex-col items-center justify-center gap-1 ${
                  rating === 'bad'
                    ? 'bg-gray-100 border-gray-400 text-gray-800 shadow-sm'
                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span className="text-base">😕</span>
                <span>使わない</span>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">
              2. 意見・要望・課題点などを教えてください（実名不要）
            </label>
            <textarea
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="例: 会費の集金状況や、サークルの引き継ぎ資料なども一括管理できたら神ツールだと思います！"
              className="w-full text-xs p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-hojicha-500 focus:border-hojicha-500 bg-white"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={!comment.trim()}
            className={`w-full py-2.5 px-4 text-xs font-medium text-white rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${
              comment.trim() 
                ? 'bg-hojicha-900 hover:bg-hojicha-800 shadow-sm' 
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            {isSubmitted ? (
              <>
                <CheckCircle className="w-3.5 h-3.5" />
                <span>送信しました！協力感謝です！</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>テスト評価を送信する</span>
              </>
            )}
          </button>
        </form>

        {/* Saved Feedback list */}
        <div className="mt-6 border-t border-gray-100 pt-5">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-semibold text-gray-600 flex items-center gap-1">
              <MessageSquare className="w-3.5 h-3.5 text-gray-400" />
              <span>テスターの声・ログ ({totalCount})</span>
            </h4>
            {feedbacks.length > 0 && (
              <button 
                onClick={handleClear}
                className="text-[10px] text-red-500 hover:underline flex items-center gap-0.5 cursor-pointer bg-none border-none"
              >
                <RefreshCw className="w-2.5 h-2.5" />
                <span>クリア</span>
              </button>
            )}
          </div>

          <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
            {feedbacks.length > 0 ? (
              feedbacks.map((item) => (
                <div key={item.id} className="p-2.5 bg-gray-50 rounded-lg border border-gray-100 text-xs">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-semibold text-gray-700">
                      {item.rating === 'good' && '😍 使いたい！'}
                      {item.rating === 'neutral' && '🙂 あれば便利'}
                      {item.rating === 'bad' && '😕 使わない'}
                    </span>
                    <span className="text-[10px] text-gray-400 font-light">{item.timestamp}</span>
                  </div>
                  <p className="text-gray-600 font-light leading-relaxed whitespace-pre-wrap">{item.comment}</p>
                </div>
              ))
            ) : (
              <div className="text-center py-6 text-gray-400 text-[11px] font-light">
                <AlertCircle className="w-5 h-5 mx-auto text-gray-300 mb-1" />
                <span>フィードバックはまだありません。上のフォームから最初の評価を送信してみましょう！</span>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
