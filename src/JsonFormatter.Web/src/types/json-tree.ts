export type ParseResult = {
  success: true;
  formattedText: string;
  parseTimeMs: number;
} | {
  success: false;
  error: string;
  parseTimeMs: number;
};
