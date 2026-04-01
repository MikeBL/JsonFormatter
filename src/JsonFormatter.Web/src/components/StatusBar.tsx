import type { ParseResult } from '../types/json-tree';

interface StatusBarProps {
  result: ParseResult | null;
}

export function StatusBar({ result }: StatusBarProps) {
  if (!result) {
    return (
      <div className="status-bar">
        <span>Paste JSON and click Format</span>
      </div>
    );
  }

  if (!result.success) {
    return (
      <div className="status-bar error">
        <span className="status-error">Parse Error: {result.error}</span>
        <span className="status-time">{result.parseTimeMs.toFixed(1)}ms</span>
      </div>
    );
  }

  return (
    <div className="status-bar">
      <span>{result.nodeCount} nodes</span>
      <span className="status-time">{result.parseTimeMs.toFixed(1)}ms</span>
    </div>
  );
}
