import { LanguageConfig } from '../types';

// Cấu hình các ngôn ngữ lập trình với Judge0 language IDs
export const LANGUAGES: Record<string, LanguageConfig> = {
  javascript: {
    id: 63, // Node.js
    name: 'javascript',
    displayName: 'JavaScript',
    defaultCode: `// Viết code JavaScript của bạn ở đây
console.log("Hello, World!");`
  },
  python: {
    id: 71, // Python 3
    name: 'python',
    displayName: 'Python',
    defaultCode: `# Viết code Python của bạn ở đây
print("Hello, World!")`
  },
  cpp: {
    id: 54, // C++ (GCC 9.2.0)
    name: 'cpp',
    displayName: 'C++',
    defaultCode: `#include <iostream>
using namespace std;

int main() {
    // Viết code C++ của bạn ở đây
    cout << "Hello, World!" << endl;
    return 0;
}`
  }
};

// Danh sách ngôn ngữ để hiển thị trong dropdown
export const LANGUAGE_OPTIONS = Object.values(LANGUAGES);
