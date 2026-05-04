import React from 'react';

interface ProgressBarProps {
  percentage: number;
  completedLessons: number;
  totalLessons: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  percentage,
  completedLessons,
  totalLessons
}) => {
  return (
    <div className="bg-gray-800 px-4 py-3 border-b border-gray-700">
      <div className="flex items-center justify-between mb-2">
        <div className="text-sm font-medium text-gray-300">
          📊 Tiến trình học tập
        </div>
        <div className="text-sm font-semibold text-blue-400">
          {completedLessons}/{totalLessons} bài
        </div>
      </div>
      
      <div className="relative w-full h-3 bg-gray-700 rounded-full overflow-hidden">
        <div
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        >
          <div className="absolute inset-0 bg-white opacity-20 animate-pulse"></div>
        </div>
      </div>
      
      <div className="mt-1 text-xs text-gray-400 text-right">
        {percentage}% hoàn thành
      </div>
    </div>
  );
};

export default ProgressBar;
