import React from 'react';
import { CodeExecutionResponse, SubmissionResponse } from '../types';

interface ConsoleProps {
  output: CodeExecutionResponse | null;
  submissionResult: SubmissionResponse | null;
  isRunning: boolean;
}

const Console: React.FC<ConsoleProps> = ({ output, submissionResult, isRunning }) => {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="h-full bg-gray-900 text-white flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between bg-gray-800 px-4 py-2 border-b border-gray-700">
        <h3 className="text-sm font-semibold">📟 Console Output</h3>
        {output && (
          <button
            onClick={() => copyToClipboard(output.stdout || output.stderr || '')}
            className="text-xs bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded transition-colors"
          >
            📋 Copy
          </button>
        )}
      </div>
      
      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 font-mono text-sm">
        {isRunning && (
          <div className="flex items-center space-x-2 text-yellow-400">
            <div className="animate-spin">⏳</div>
            <span>Đang thực thi code...</span>
          </div>
        )}
        
        {!isRunning && !output && !submissionResult && (
          <div className="text-gray-500 italic">
            Nhấn "Run Code" để chạy thử hoặc "Submit" để nộp bài...
          </div>
        )}
        
        {/* Kết quả chạy code thông thường */}
        {output && !submissionResult && (
          <div>
            {output.stdout && (
              <div className="mb-4">
                <div className="text-green-400 font-semibold mb-2">✓ Output:</div>
                <pre className="bg-gray-800 p-3 rounded whitespace-pre-wrap break-words">
                  {output.stdout}
                </pre>
              </div>
            )}
            
            {output.stderr && (
              <div className="mb-4">
                <div className="text-red-400 font-semibold mb-2">✗ Error:</div>
                <pre className="bg-red-900/20 border border-red-500/30 p-3 rounded whitespace-pre-wrap break-words text-red-300">
                  {output.stderr}
                </pre>
              </div>
            )}
            
            <div className="text-xs text-gray-500 mt-3 space-y-1">
              <div>Status: {output.status}</div>
              {output.time && <div>Time: {output.time}</div>}
              {output.memory && <div>Memory: {output.memory}</div>}
            </div>
          </div>
        )}
        
        {/* Kết quả submit */}
        {submissionResult && (
          <div>
            <div className={`text-lg font-bold mb-4 ${submissionResult.passed ? 'text-green-400' : 'text-red-400'}`}>
              {submissionResult.passed ? '✓ Accepted!' : '✗ Wrong Answer'}
            </div>
            
            <div className="mb-4 text-gray-300">
              Passed: {submissionResult.passedTests}/{submissionResult.totalTests} test cases
            </div>
            
            <div className="space-y-3">
              {submissionResult.results.map((result, index) => (
                <div
                  key={index}
                  className={`p-3 rounded border ${
                    result.passed
                      ? 'bg-green-900/20 border-green-500/30'
                      : 'bg-red-900/20 border-red-500/30'
                  }`}
                >
                  <div className={`font-semibold mb-2 ${result.passed ? 'text-green-400' : 'text-red-400'}`}>
                    {result.passed ? '✓' : '✗'} Test Case {result.testCase}
                  </div>
                  
                  {result.input && (
                    <div className="mb-2">
                      <div className="text-xs text-gray-400">Input:</div>
                      <pre className="text-xs bg-gray-800 p-2 rounded mt-1">{result.input}</pre>
                    </div>
                  )}
                  
                  <div className="mb-2">
                    <div className="text-xs text-gray-400">Expected:</div>
                    <pre className="text-xs bg-gray-800 p-2 rounded mt-1">{result.expectedOutput}</pre>
                  </div>
                  
                  <div className="mb-2">
                    <div className="text-xs text-gray-400">Your Output:</div>
                    <pre className={`text-xs p-2 rounded mt-1 ${
                      result.passed ? 'bg-gray-800' : 'bg-red-900/30'
                    }`}>
                      {result.actualOutput || '(no output)'}
                    </pre>
                  </div>
                  
                  {result.error && (
                    <div>
                      <div className="text-xs text-red-400">Error:</div>
                      <pre className="text-xs bg-red-900/30 p-2 rounded mt-1 text-red-300">
                        {result.error}
                      </pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Console;
