import Editor from '@monaco-editor/react';

interface JsonInputProps {
  value: string;
  onChange: (value: string) => void;
  isDark: boolean;
}

export function JsonInput({ value, onChange, isDark }: JsonInputProps) {
  return (
    <Editor
      language="json"
      theme={isDark ? 'vs-dark' : 'vs'}
      value={value}
      onChange={(v) => onChange(v ?? '')}
      options={{
        minimap: { enabled: false },
        fontSize: 13,
        mouseWheelZoom: true,
        fontFamily: "'Cascadia Code', Consolas, 'Courier New', monospace",
        lineNumbers: 'on',
        scrollBeyondLastLine: false,
        wordWrap: 'on',
        automaticLayout: true,
        tabSize: 2,
        renderLineHighlight: 'line',
        padding: { top: 8 },
      }}
    />
  );
}
