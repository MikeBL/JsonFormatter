import { useState, useCallback, useEffect, useRef } from 'react';
import { JsonInput } from './components/JsonInput';
import { JsonTreeView } from './components/JsonTreeView';
import { Toolbar } from './components/Toolbar';
import { StatusBar } from './components/StatusBar';
import { useJsonParser } from './hooks/useJsonParser';
import './App.css';

function App() {
  const [rawJson, setRawJson] = useState('');
  const [isDark, setIsDark] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );
  const { result, expandedNodes, parse, toggleNode, expandAll, collapseAll, clear } = useJsonParser();
  const [splitPos, setSplitPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setIsDark(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (isDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDark]);

  const handleFormat = useCallback(() => {
    if (rawJson.trim()) parse(rawJson);
  }, [rawJson, parse]);

  const handleCopy = useCallback(async () => {
    if (result && result.success) {
      await navigator.clipboard.writeText(result.formattedText);
    }
  }, [result]);

  const handleClear = useCallback(() => {
    setRawJson('');
    clear();
  }, [clear]);

  // Keyboard shortcut: Ctrl+Enter to format
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'Enter') {
        e.preventDefault();
        handleFormat();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [handleFormat]);

  // Drag to resize panels
  const onSplitterMouseDown = useCallback(() => {
    isDragging.current = true;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  }, []);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging.current || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      setSplitPos(Math.min(80, Math.max(20, pct)));
    };
    const onMouseUp = () => {
      isDragging.current = false;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  return (
    <div className={`app ${isDark ? 'dark' : 'light'}`}>
      <Toolbar
        onFormat={handleFormat}
        onCopy={handleCopy}
        onClear={handleClear}
        onExpandAll={expandAll}
        onCollapseAll={collapseAll}
        hasResult={result !== null && result.success}
      />
      <div className="main-content" ref={containerRef}>
        <div className="panel input-panel" style={{ width: `${splitPos}%` }}>
          <div className="panel-header">Input</div>
          <div className="panel-body">
            <JsonInput value={rawJson} onChange={setRawJson} isDark={isDark} />
          </div>
        </div>
        <div className="splitter" onMouseDown={onSplitterMouseDown} />
        <div className="panel output-panel" style={{ width: `${100 - splitPos}%` }}>
          <div className="panel-header">Formatted Output</div>
          <div className="panel-body">
            {result && result.success ? (
              <JsonTreeView
                root={result.root}
                expandedNodes={expandedNodes}
                onToggle={toggleNode}
              />
            ) : result && !result.success ? (
              <div className="error-display">
                <div className="error-title">Parse Error</div>
                <div className="error-message">{result.error}</div>
              </div>
            ) : (
              <div className="placeholder">
                Paste JSON on the left and click <strong>Format</strong> or press <kbd>Ctrl+Enter</kbd>
              </div>
            )}
          </div>
        </div>
      </div>
      <StatusBar result={result} />
    </div>
  );
}

export default App;
