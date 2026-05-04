import React from 'react';
import { Lesson } from '../types';

interface LessonContentProps {
  lesson: Lesson;
}

const LessonContent: React.FC<LessonContentProps> = ({ lesson }) => {
  return (
    <div className="h-full overflow-y-auto bg-white p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">{lesson.title}</h1>
      
      <div className="prose max-w-none">
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
          <p className="text-blue-800">{lesson.description}</p>
        </div>
        
        <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
          {lesson.content}
        </div>
        
        {lesson.testCases.length > 0 && (
          <div className="mt-6 bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              📝 Test Cases ({lesson.testCases.length})
            </h3>
            <div className="space-y-3">
              {lesson.testCases.map((testCase, index) => (
                <div key={index} className="bg-white p-3 rounded border border-gray-200">
                  <div className="text-sm font-medium text-gray-600 mb-2">
                    {testCase.description}
                  </div>
                  {testCase.input && (
                    <div className="mb-2">
                      <span className="text-xs font-semibold text-gray-500">Input:</span>
                      <pre className="text-xs bg-gray-100 p-2 rounded mt-1 overflow-x-auto">
                        {testCase.input}
                      </pre>
                    </div>
                  )}
                  <div>
                    <span className="text-xs font-semibold text-gray-500">Expected Output:</span>
                    <pre className="text-xs bg-gray-100 p-2 rounded mt-1 overflow-x-auto">
                      {testCase.expectedOutput}
                    </pre>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LessonContent;
