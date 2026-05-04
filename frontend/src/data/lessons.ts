import { Lesson } from '../types';

export const lessonsData: Lesson[] = [
  {
    id: '1',
    title: 'Bài 1: Hello World',
    description: 'Học cách in ra màn hình',
    content: `
# Hello World

Đây là bài học đầu tiên. Hãy viết chương trình in ra dòng chữ "Hello, World!".

## Yêu cầu:
- In ra dòng chữ: Hello, World!
- Không có khoảng trắng thừa
- Kết thúc bằng dấu xuống dòng

## Gợi ý:
- JavaScript: console.log()
- Python: print()
- C++: cout
    `,
    exampleCode: {
      javascript: `// Viết code của bạn ở đây
console.log("Hello, World!");`,
      python: `# Viết code của bạn ở đây
print("Hello, World!")`,
      cpp: `#include <iostream>
using namespace std;

int main() {
    // Viết code của bạn ở đây
    cout << "Hello, World!" << endl;
    return 0;
}`
    },
    testCases: [
      {
        input: '',
        expectedOutput: 'Hello, World!',
        description: 'Test case 1: In ra Hello, World!'
      }
    ]
  },
  {
    id: '2',
    title: 'Bài 2: Tính tổng hai số',
    description: 'Nhập vào hai số và tính tổng',
    content: `
# Tính tổng hai số

Viết chương trình nhập vào hai số nguyên và in ra tổng của chúng.

## Input:
- Dòng 1: Số nguyên a
- Dòng 2: Số nguyên b

## Output:
- In ra tổng a + b

## Ví dụ:
Input:
\`\`\`
5
3
\`\`\`

Output:
\`\`\`
8
\`\`\`
    `,
    exampleCode: {
      javascript: `// Đọc input từ stdin
const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let lines = [];
rl.on('line', (line) => {
    lines.push(line);
}).on('close', () => {
    const a = parseInt(lines[0]);
    const b = parseInt(lines[1]);
    console.log(a + b);
});`,
      python: `# Đọc input
a = int(input())
b = int(input())

# Tính và in kết quả
print(a + b)`,
      cpp: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << a + b << endl;
    return 0;
}`
    },
    testCases: [
      {
        input: '5\n3',
        expectedOutput: '8',
        description: 'Test case 1: 5 + 3 = 8'
      },
      {
        input: '10\n20',
        expectedOutput: '30',
        description: 'Test case 2: 10 + 20 = 30'
      },
      {
        input: '-5\n5',
        expectedOutput: '0',
        description: 'Test case 3: -5 + 5 = 0'
      }
    ]
  },
  {
    id: '3',
    title: 'Bài 3: Kiểm tra số chẵn lẻ',
    description: 'Kiểm tra một số là chẵn hay lẻ',
    content: `
# Kiểm tra số chẵn lẻ

Viết chương trình nhập vào một số nguyên và kiểm tra số đó là chẵn hay lẻ.

## Input:
- Một số nguyên n

## Output:
- In ra "CHAN" nếu n là số chẵn
- In ra "LE" nếu n là số lẻ

## Ví dụ:
Input: 4
Output: CHAN

Input: 7
Output: LE
    `,
    exampleCode: {
      javascript: `const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.on('line', (line) => {
    const n = parseInt(line);
    if (n % 2 === 0) {
        console.log("CHAN");
    } else {
        console.log("LE");
    }
    rl.close();
});`,
      python: `n = int(input())
if n % 2 == 0:
    print("CHAN")
else:
    print("LE")`,
      cpp: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    if (n % 2 == 0) {
        cout << "CHAN" << endl;
    } else {
        cout << "LE" << endl;
    }
    return 0;
}`
    },
    testCases: [
      {
        input: '4',
        expectedOutput: 'CHAN',
        description: 'Test case 1: 4 là số chẵn'
      },
      {
        input: '7',
        expectedOutput: 'LE',
        description: 'Test case 2: 7 là số lẻ'
      },
      {
        input: '0',
        expectedOutput: 'CHAN',
        description: 'Test case 3: 0 là số chẵn'
      }
    ]
  }
];
