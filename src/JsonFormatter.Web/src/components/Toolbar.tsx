interface ToolbarProps {
  onFormat: () => void;
  onCopy: () => void;
  onClear: () => void;
  onExpandAll: () => void;
  onCollapseAll: () => void;
  hasResult: boolean;
}

export function Toolbar({ onFormat, onCopy, onClear, onExpandAll, onCollapseAll, hasResult }: ToolbarProps) {
  return (
    <div className="toolbar">
      <div className="toolbar-group">
        <button className="toolbar-btn primary" onClick={onFormat} title="Format JSON (Ctrl+Enter)">
          <span className="btn-icon">✦</span> Format
        </button>
        <button className="toolbar-btn" onClick={onCopy} disabled={!hasResult} title="Copy formatted JSON">
          <span className="btn-icon">⎘</span> Copy
        </button>
        <button className="toolbar-btn" onClick={onClear} title="Clear all">
          <span className="btn-icon">✕</span> Clear
        </button>
      </div>
      <div className="toolbar-group">
        <button className="toolbar-btn" onClick={onExpandAll} disabled={!hasResult}>
          Expand All
        </button>
        <button className="toolbar-btn" onClick={onCollapseAll} disabled={!hasResult}>
          Collapse All
        </button>
      </div>
    </div>
  );
}
