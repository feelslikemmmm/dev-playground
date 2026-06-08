function safeJsonParse<T>(text: string, guard: (v: unknown) => v is T): T | null {
  try {
    const value: unknown = JSON.parse(text);
    return guard(value) ? value : null;
  } catch {
    return null;
  }
}

const isStringArray = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === 'string');

console.log(safeJsonParse('["a","b"]', isStringArray));
console.log(safeJsonParse('[1]', isStringArray)); // null
