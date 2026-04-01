import { useState, useCallback } from 'react';
import type { ParseResult } from '../types/json-tree';

export function useJsonParser() {
  const [result, setResult] = useState<ParseResult | null>(null);

  const format = useCallback((input: string): string | null => {
    const start = performance.now();
    try {
      const parsed = JSON.parse(input);
      const formattedText = JSON.stringify(parsed, null, 2);
      const elapsed = performance.now() - start;

      setResult({
        success: true,
        formattedText,
        parseTimeMs: elapsed,
      });

      return formattedText;
    } catch (e) {
      const elapsed = performance.now() - start;
      setResult({
        success: false,
        error: e instanceof Error ? e.message : 'Unknown parse error',
        parseTimeMs: elapsed,
      });
      return null;
    }
  }, []);

  const clear = useCallback(() => {
    setResult(null);
  }, []);

  return { result, format, clear };
}
