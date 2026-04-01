import { useState, useCallback } from 'react';
import type { JsonTreeNode, JsonValueType, ParseResult } from '../types/json-tree';

let nodeIdCounter = 0;

function getValueType(value: unknown): JsonValueType {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  switch (typeof value) {
    case 'string': return 'string';
    case 'number': return 'number';
    case 'boolean': return 'boolean';
    case 'object': return 'object';
    default: return 'string';
  }
}

function buildTree(
  value: unknown,
  key: string | null,
  depth: number,
  lineRef: { current: number }
): JsonTreeNode {
  const type = getValueType(value);
  const id = `node-${nodeIdCounter++}`;
  const lineNumber = lineRef.current;

  if (type === 'object' && value !== null) {
    const entries = Object.entries(value as Record<string, unknown>);
    lineRef.current++; // opening {
    const children = entries.map(([k, v]) => buildTree(v, k, depth + 1, lineRef));
    const closingLine = lineRef.current;
    lineRef.current++; // closing }
    return {
      id, key, type, depth, lineNumber,
      children,
      lineSpan: closingLine - lineNumber + 1,
    };
  }

  if (type === 'array') {
    const arr = value as unknown[];
    lineRef.current++; // opening [
    const children = arr.map((item, i) => buildTree(item, `${i}`, depth + 1, lineRef));
    const closingLine = lineRef.current;
    lineRef.current++; // closing ]
    return {
      id, key, type, depth, lineNumber,
      children,
      lineSpan: closingLine - lineNumber + 1,
    };
  }

  // Leaf node
  const displayValue = type === 'string' ? `"${value}"` : String(value);
  lineRef.current++;
  return {
    id, key, type, value: displayValue, depth, lineNumber,
    children: [],
    lineSpan: 1,
  };
}

export function useJsonParser() {
  const [result, setResult] = useState<ParseResult | null>(null);
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set());

  const parse = useCallback((input: string) => {
    const start = performance.now();
    try {
      const parsed = JSON.parse(input);
      nodeIdCounter = 0;
      const lineRef = { current: 1 };
      const root = buildTree(parsed, null, 0, lineRef);
      const formattedText = JSON.stringify(parsed, null, 2);
      const elapsed = performance.now() - start;

      // Count all nodes
      let count = 0;
      const walk = (node: JsonTreeNode) => {
        count++;
        node.children.forEach(walk);
      };
      walk(root);

      const parseResult: ParseResult = {
        success: true,
        root,
        formattedText,
        nodeCount: count,
        parseTimeMs: elapsed,
      };
      setResult(parseResult);

      // Expand all by default
      const allIds = new Set<string>();
      const collectIds = (node: JsonTreeNode) => {
        if (node.children.length > 0) allIds.add(node.id);
        node.children.forEach(collectIds);
      };
      collectIds(root);
      setExpandedNodes(allIds);
    } catch (e) {
      const elapsed = performance.now() - start;
      setResult({
        success: false,
        error: e instanceof Error ? e.message : 'Unknown parse error',
        parseTimeMs: elapsed,
      });
    }
  }, []);

  const toggleNode = useCallback((nodeId: string) => {
    setExpandedNodes(prev => {
      const next = new Set(prev);
      if (next.has(nodeId)) next.delete(nodeId);
      else next.add(nodeId);
      return next;
    });
  }, []);

  const expandAll = useCallback(() => {
    if (!result || !result.success) return;
    const allIds = new Set<string>();
    const collect = (node: JsonTreeNode) => {
      if (node.children.length > 0) allIds.add(node.id);
      node.children.forEach(collect);
    };
    collect(result.root);
    setExpandedNodes(allIds);
  }, [result]);

  const collapseAll = useCallback(() => {
    setExpandedNodes(new Set());
  }, []);

  const clear = useCallback(() => {
    setResult(null);
    setExpandedNodes(new Set());
  }, []);

  return { result, expandedNodes, parse, toggleNode, expandAll, collapseAll, clear };
}
