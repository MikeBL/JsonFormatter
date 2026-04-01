import type { JsonTreeNode } from '../types/json-tree';

interface JsonTreeViewProps {
  root: JsonTreeNode;
  expandedNodes: Set<string>;
  onToggle: (nodeId: string) => void;
}

const TYPE_COLORS: Record<string, string> = {
  string: '#22863a',
  number: '#005cc5',
  boolean: '#e36209',
  null: '#6a737d',
  key: '#6f42c1',
  bracket: '#586069',
};

const TYPE_COLORS_DARK: Record<string, string> = {
  string: '#9ece6a',
  number: '#7aa2f7',
  boolean: '#ff9e64',
  null: '#565f89',
  key: '#bb9af7',
  bracket: '#a9b1d6',
};

function getColors(isDark: boolean) {
  return isDark ? TYPE_COLORS_DARK : TYPE_COLORS;
}

function JsonNodeRow({
  node,
  expandedNodes,
  onToggle,
  isDark,
  isLast,
}: {
  node: JsonTreeNode;
  expandedNodes: Set<string>;
  onToggle: (id: string) => void;
  isDark: boolean;
  isLast: boolean;
}) {
  const colors = getColors(isDark);
  const isExpandable = node.children.length > 0;
  const isExpanded = expandedNodes.has(node.id);
  const indent = node.depth * 20;
  const comma = isLast ? '' : ',';

  if (!isExpandable) {
    // Leaf node
    return (
      <div className="tree-row" style={{ paddingLeft: indent }}>
        <span className="line-number">{node.lineNumber}</span>
        <span className="toggle-spacer" />
        {node.key !== null && (
          <>
            <span style={{ color: colors.key }}>"{node.key}"</span>
            <span style={{ color: colors.bracket }}>: </span>
          </>
        )}
        <span style={{ color: colors[node.type] }}>{node.value}</span>
        <span style={{ color: colors.bracket }}>{comma}</span>
      </div>
    );
  }

  const openBracket = node.type === 'object' ? '{' : '[';
  const closeBracket = node.type === 'object' ? '}' : ']';

  if (!isExpanded) {
    // Collapsed
    const childCount = node.children.length;
    const summary = node.type === 'object'
      ? `{...} ${childCount} ${childCount === 1 ? 'key' : 'keys'}`
      : `[...] ${childCount} ${childCount === 1 ? 'item' : 'items'}`;
    return (
      <div className="tree-row" style={{ paddingLeft: indent }}>
        <span className="line-number">{node.lineNumber}</span>
        <span className="toggle" onClick={() => onToggle(node.id)}>▶</span>
        {node.key !== null && (
          <>
            <span style={{ color: colors.key }}>"{node.key}"</span>
            <span style={{ color: colors.bracket }}>: </span>
          </>
        )}
        <span className="collapsed-summary" style={{ color: colors.bracket }}>{summary}</span>
        <span style={{ color: colors.bracket }}>{comma}</span>
      </div>
    );
  }

  // Expanded
  return (
    <>
      <div className="tree-row" style={{ paddingLeft: indent }}>
        <span className="line-number">{node.lineNumber}</span>
        <span className="toggle" onClick={() => onToggle(node.id)}>▼</span>
        {node.key !== null && (
          <>
            <span style={{ color: colors.key }}>"{node.key}"</span>
            <span style={{ color: colors.bracket }}>: </span>
          </>
        )}
        <span style={{ color: colors.bracket }}>{openBracket}</span>
      </div>
      {node.children.map((child, i) => (
        <JsonNodeRow
          key={child.id}
          node={child}
          expandedNodes={expandedNodes}
          onToggle={onToggle}
          isDark={isDark}
          isLast={i === node.children.length - 1}
        />
      ))}
      <div className="tree-row" style={{ paddingLeft: indent }}>
        <span className="line-number">{node.lineNumber + node.lineSpan - 1}</span>
        <span className="toggle-spacer" />
        <span style={{ color: colors.bracket }}>{closeBracket}{comma}</span>
      </div>
    </>
  );
}

export function JsonTreeView({ root, expandedNodes, onToggle }: JsonTreeViewProps) {
  const isDark = document.documentElement.classList.contains('dark');

  return (
    <div className="tree-view">
      <JsonNodeRow
        node={root}
        expandedNodes={expandedNodes}
        onToggle={onToggle}
        isDark={isDark}
        isLast={true}
      />
    </div>
  );
}
