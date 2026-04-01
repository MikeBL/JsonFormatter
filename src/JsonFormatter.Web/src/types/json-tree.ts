export type JsonValueType = 'object' | 'array' | 'string' | 'number' | 'boolean' | 'null';

export interface JsonTreeNode {
  id: string;
  key: string | null;
  type: JsonValueType;
  value?: string;
  children: JsonTreeNode[];
  depth: number;
  lineNumber: number;
  /** Number of lines this node spans (including children) */
  lineSpan: number;
}

export type ParseResult = {
  success: true;
  root: JsonTreeNode;
  formattedText: string;
  nodeCount: number;
  parseTimeMs: number;
} | {
  success: false;
  error: string;
  parseTimeMs: number;
};
