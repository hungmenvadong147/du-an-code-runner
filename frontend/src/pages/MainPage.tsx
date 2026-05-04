import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import LessonContent from '../components/LessonContent';
import CodeEditor from '../components/CodeEditor';
import Console from '../components/Console';
import { Lesson, Language, CodeExecutionResponse, SubmissionResponse } from '../types';
import { runCode, submitCode } from '../services/api';
import { lessonsData } from '../data/lessons';
import { useProgress } from '../hooks/useProgress';
import { useDebounce } from '../hooks/useDebounce';

const MainPage: React.FC = () => {
  // State management
  const [lessons] = useState<Lesson[]>(lessonsData);
  const [selectedLessonId, setSelectedLessonId] = useState<string>('1');
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [language, setLanguage] = useState<Language>('javascript');
  const [code, setCode] = useState<string>('');
  const [output, setOutput] = useState<CodeExecutionResponse | null>(null);
  const [submissionResult, setSubmissionResult] = useState<SubmissionResponse | null>(null);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);

  // Progress tracking
  const {
    progressData,
    loading: progressLoading,
    updateLessonProgress,
    getLessonProgressStatus,
    getSavedCode,
    userId
  } = useProgress();

  // Debounce code để auto-save
  const debouncedCode = useDebounce(code, 2000); // 2 giây

  // Load lesson khi chọn bài mới
  useEffect(() => {
    const lesson = lessons.find(l => l.id === selectedLessonId);
    if (lesson) {
      setSelectedLesson(lesson);
      
      // Đánh dấu bài học là "in_progress" khi mở
      const currentStatus = getLessonProgressStatus(lesson.id);
      if (currentStatus === 'not_started') {
        updateLessonProgress(lesson.id, 'in_progress');
      }
      
      // Load code đã lưu từ server hoặc code mẫu
      const savedCode = getSavedCode(lesson.id);
      if (savedCode) {
        setCode(savedCode);
      } else {
        setCode(lesson.exampleCode[language]);
      }
      
      // Reset output khi chuyển bài
      setOutput(null);
      setSubmissionResult(null);
    }
  }, [selectedLessonId, lessons, language, getLessonProgressStatus, getSavedCode, updateLessonProgress]);

  // Auto-save code khi user gõ (debounced)
  useEffect(() => {
    if (selectedLesson && debouncedCode && !progressLoading) {
      // Chỉ save nếu code khác với code đã lưu
      const savedCode = getSavedCode(selectedLesson.id);
      if (savedCode !== debouncedCode) {
        updateLessonProgress(selectedLesson.id, undefined, debouncedCode)
          .catch(err => console.error('Failed to auto-save code:', err));
      }
    }
  }, [debouncedCode, selectedLesson, progressLoading, getSavedCode, updateLessonProgress]);

  // Xử lý chạy code
  const handleRunCode = async () => {
    if (!code.trim()) {
      alert('Vui lòng nhập code!');
      return;
    }

    setIsRunning(true);
    setOutput(null);
    setSubmissionResult(null);

    try {
      const result = await runCode({
        code,
        language,
        stdin: ''
      });
      setOutput(result);
      
      // Lưu code khi run
      if (selectedLesson) {
        await updateLessonProgress(selectedLesson.id, undefined, code);
      }
    } catch (error: any) {
      setOutput({
        stdout: '',
        stderr: error.response?.data?.error || error.message || 'Lỗi khi chạy code',
        status: 'Error',
        time: '',
        memory: ''
      });
    } finally {
      setIsRunning(false);
    }
  };

  // Xử lý submit bài
  const handleSubmit = async () => {
    if (!code.trim()) {
      alert('Vui lòng nhập code!');
      return;
    }

    if (!selectedLesson) {
      return;
    }

    setIsRunning(true);
    setOutput(null);
    setSubmissionResult(null);

    try {
      const result = await submitCode({
        code,
        language,
        lessonId: selectedLesson.id,
        userId // Gửi userId để backend tự động cập nhật progress
      });
      setSubmissionResult(result);
      
      // Backend đã tự động cập nhật progress, chỉ cần reload
      // (hook useProgress sẽ tự động reload sau khi update)
    } catch (error: any) {
      alert(error.response?.data?.error || error.message || 'Lỗi khi submit code');
    } finally {
      setIsRunning(false);
    }
  };

  // Xử lý thay đổi ngôn ngữ
  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
    // Load code đã lưu hoặc code mẫu
    if (selectedLesson) {
      const savedCode = getSavedCode(selectedLesson.id);
      if (savedCode) {
        setCode(savedCode);
      } else {
        setCode(selectedLesson.exampleCode[newLanguage]);
      }
    }
  };

  if (!selectedLesson) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900 text-white">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">⏳</div>
          <div>Đang tải...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        lessons={lessons}
        selectedLessonId={selectedLessonId}
        onSelectLesson={setSelectedLessonId}
        progressData={progressData || undefined}
      />
      
      {/* Main content area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top section: Lesson content and Code editor */}
        <div className="flex-1 flex overflow-hidden">
          {/* Lesson content */}
          <div className="w-1/2 border-r border-gray-300 overflow-hidden">
            <LessonContent lesson={selectedLesson} />
          </div>
          
          {/* Code editor */}
          <div className="w-1/2 overflow-hidden">
            <CodeEditor
              code={code}
              language={language}
              onCodeChange={setCode}
              onLanguageChange={handleLanguageChange}
              onRun={handleRunCode}
              onSubmit={handleSubmit}
              isRunning={isRunning}
              isDarkMode={isDarkMode}
            />
          </div>
        </div>
        
        {/* Bottom section: Console */}
        <div className="h-64 border-t border-gray-700">
          <Console
            output={output}
            submissionResult={submissionResult}
            isRunning={isRunning}
          />
        </div>
      </div>
      
      {/* Dark mode toggle (floating button) */}
      <button
        onClick={() => setIsDarkMode(!isDarkMode)}
        className="fixed bottom-4 right-4 bg-gray-800 hover:bg-gray-700 text-white p-3 rounded-full shadow-lg transition-colors z-50"
        title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
      >
        {isDarkMode ? '☀️' : '🌙'}
      </button>
      
      {/* Auto-save indicator */}
      {debouncedCode !== code && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-black px-4 py-2 rounded-full text-sm font-medium shadow-lg z-50">
          💾 Đang lưu...
        </div>
      )}
    </div>
  );
};

export default MainPage;
