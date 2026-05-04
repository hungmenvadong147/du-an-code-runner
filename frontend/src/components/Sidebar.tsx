import React from 'react';
import { Lesson, ProgressStatus } from '../types';
import ProgressBar from './ProgressBar';

interface SidebarProps {
  lessons: Lesson[];
  selectedLessonId: string;
  onSelectLesson: (lessonId: string) => void;
  progressData?: {
    completedLessons: number;
    totalLessons: number;
    progressPercentage: number;
    lessons: Array<{ lessonId: string; status: ProgressStatus }>;
  };
}

// Icon cho từng trạng thái
const getStatusIcon = (status: ProgressStatus): string => {
  switch (status) {
    case 'completed':
      return '✅'; // Hoàn thành
    case 'in_progress':
      return '🟡'; // Đang học
    case 'not_started':
    default:
      return '⚪'; // Chưa học
  }
};

const Sidebar: React.FC<SidebarProps> = ({
  lessons,
  selectedLessonId,
  onSelectLesson,
  progressData
}) => {
  // Lấy status của một bài học
  const getLessonStatus = (lessonId: string): ProgressStatus => {
    if (!progressData) return 'not_started';
    const lesson = progressData.lessons.find(l => l.lessonId === lessonId);
    return lesson?.status || 'not_started';
  };

  return (
    <div className="w-64 bg-gray-800 text-white h-screen overflow-y-auto flex flex-col">
      <div className="p-4 border-b border-gray-700">
        <h1 className="text-xl font-bold">📚 E-Learning</h1>
        <p className="text-sm text-gray-400 mt-1">Code Runner Platform</p>
      </div>
      
      {/* Progress Bar */}
      {progressData && (
        <ProgressBar
          percentage={progressData.progressPercentage}
          completedLessons={progressData.completedLessons}
          totalLessons={progressData.totalLessons}
        />
      )}
      
      <div className="flex-1 p-2 overflow-y-auto">
        <h2 className="px-3 py-2 text-sm font-semibold text-gray-400 uppercase">
          Danh sách bài học
        </h2>
        
        <div className="space-y-1">
          {lessons.map((lesson) => {
            const status = getLessonStatus(lesson.id);
            const icon = getStatusIcon(status);
            
            return (
              <button
                key={lesson.id}
                onClick={() => onSelectLesson(lesson.id)}
                className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                  selectedLessonId === lesson.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
              >
                <div className="flex items-start space-x-2">
                  <span className="text-lg flex-shrink-0 mt-0.5">{icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{lesson.title}</div>
                    <div className="text-xs text-gray-400 mt-1 line-clamp-2">
                      {lesson.description}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
      
      {/* Footer với thống kê */}
      {progressData && (
        <div className="p-4 border-t border-gray-700 bg-gray-900">
          <div className="text-xs text-gray-400 space-y-1">
            <div className="flex items-center justify-between">
              <span>✅ Hoàn thành:</span>
              <span className="font-semibold text-green-400">
                {progressData.lessons.filter(l => l.status === 'completed').length}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>🟡 Đang học:</span>
              <span className="font-semibold text-yellow-400">
                {progressData.lessons.filter(l => l.status === 'in_progress').length}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>⚪ Chưa học:</span>
              <span className="font-semibold text-gray-400">
                {progressData.lessons.filter(l => l.status === 'not_started').length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
