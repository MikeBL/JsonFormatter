interface ToolbarProps {
  onFormat: () => void;
  onCopy: () => void;
  onClear: () => void;
}

export function Toolbar({ onFormat, onCopy, onClear }: ToolbarProps) {
  return (
    <div className="toolbar">
      <div className="toolbar-group">
        <button className="toolbar-btn primary" onClick={onFormat} title="Format JSON (Ctrl+Enter)">
          <span className="btn-icon">✦</span> Format
        </button>
        <button className="toolbar-btn" onClick={onCopy} title="Copy JSON">
          <span className="btn-icon">⎘</span> Copy
        </button>
        <button className="toolbar-btn" onClick={onClear} title="Clear all">
          <span className="btn-icon">✕</span> Clear
        </button>
      </div>
    </div>
  );
}
