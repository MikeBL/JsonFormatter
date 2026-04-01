import { useState, useCallback, useEffect } from 'react';
import { JsonInput } from './components/JsonInput';
import { Toolbar } from './components/Toolbar';
import { StatusBar } from './components/StatusBar';
import { useJsonParser } from './hooks/useJsonParser';
import './App.css';

function App() {
  const [rawJson, setRawJson] = useState('');
  const [isDark, setIsDark] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );
  const { result, format, clear } = useJsonParser();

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
    if (!rawJson.trim()) return;
    const formatted = format(rawJson);
    if (formatted !== null) {
      setRawJson(formatted);
    }
  }, [rawJson, format]);

  const handleCopy = useCallback(async () => {
    if (rawJson.trim()) {
      await navigator.clipboard.writeText(rawJson);
    }
  }, [rawJson]);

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


  return (
    <div className={`app ${isDark ? 'dark' : 'light'}`}>
      <Toolbar
        onFormat={handleFormat}
        onCopy={handleCopy}
        onClear={handleClear}
      />
      <div className="main-content">
        <div className="panel">
          <div className="panel-header">JSON</div>
          <div className="panel-body">
            <JsonInput value={rawJson} onChange={setRawJson} isDark={isDark} />
          </div>
        </div>
      </div>
      <StatusBar result={result} />
    </div>
  );
}

export default App;
