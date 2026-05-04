import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Language } from '../types';
import { LANGUAGES, LANGUAGE_OPTIONS } from '../constants/languages';

interface CodeEditorProps {
  code: string;
  language: Language;
  onCodeChange: (code: string) => void;
  onLanguageChange: (language: Language) => void;
  onRun: () => void;
  onSubmit: () => void;
  isRunning: boolean;
  isDarkMode: boolean;
}

const CodeEditor: React.FC<CodeEditorProps> = ({
  code,
  language,
  onCodeChange,
  onLanguageChange,
  onRun,
  onSubmit,
  isRunning,
  isDarkMode
}) => {
  return (
    <div className="flex flex-col h-full bg-gray-900">
      {/* Toolbar */}
      <div className="flex items-center justify-between bg-gray-800 px-4 py-2 border-b border-gray-700">
        <div className="flex items-center space-x-3">
          <label className="text-sm text-gray-300 font-medium">Ngôn ngữ:</label>
          <select
            value={language}
            onChange={(e) => onLanguageChange(e.target.value as Language)}
            className="bg-gray-700 text-white px-3 py-1.5 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            disabled={isRunning}
          >
            {LANGUAGE_OPTIONS.map((lang) => (
              <option key={lang.name} value={lang.name}>
                {lang.displayName}
              </option>
            ))}
          </select>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={onRun}
            disabled={isRunning}
            className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white px-4 py-1.5 rounded font-medium transition-colors text-sm"
          >
            <span>{isRunning ? '⏳' : '▶️'}</span>
            <span>{isRunning ? 'Đang chạy...' : 'Run Code'}</span>
          </button>
          
          <button
            onClick={onSubmit}
            disabled={isRunning}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white px-4 py-1.5 rounded font-medium transition-colors text-sm"
          >
            <span>✓</span>
            <span>Submit</span>
          </button>
        </div>
      </div>
      
      {/* Editor */}
      <div className="flex-1 overflow-hidden">
        <Editor
          height="100%"
          language={language === 'cpp' ? 'cpp' : language}
          value={code}
          onChange={(value) => onCodeChange(value || '')}
          theme={isDarkMode ? 'vs-dark' : 'light'}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            wordWrap: 'on'
          }}
        />
      </div>
    </div>
  );
};

export default CodeEditor;
