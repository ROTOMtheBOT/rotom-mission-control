const patterns = [
  /(api[_-]?key\s*[:=]\s*)[^\s,;]+/gi,
  /(token\s*[:=]\s*)[^\s,;]+/gi,
  /(password\s*[:=]\s*)[^\s,;]+/gi,
  /(secret\s*[:=]\s*)[^\s,;]+/gi,
  /(authorization\s*:\s*bearer\s+)[a-z0-9._-]+/gi,
  /(ghp_[a-z0-9]{20,})/gi,
  /(sk-[a-z0-9]{20,})/gi,
  /([A-Za-z0-9+\/]{32,}={0,2})/g
];

export function sanitizeLog(input: string): string {
  let text = input || "";
  for (const rx of patterns) text = text.replace(rx, "$1[REDACTED]");
  return text.slice(0, 12000);
}
