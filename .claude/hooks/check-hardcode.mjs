#!/usr/bin/env node
/**
 * .claude/hooks/check-hardcode.mjs
 * Claude Code PreToolUse hook — 하드코딩 시각 값 감지 → exit 2 차단
 *
 * stdin : JSON { tool_name, tool_input }
 * exit 0 = clean
 * exit 2 = violation detected (tool call blocked)
 *
 * 면제 조건:
 *   - 파일 경로가 design-tokens.css 또는 *.tokens.css
 *   - 줄 끝에 // token-exempt: <사유>
 */

// 검사 대상 확장자
const CHECKED_EXT = /\.(tsx|jsx|ts|js|css)$/;

// 면제 파일 패턴: design-tokens.css, <any>.tokens.css
const EXEMPT_FILE = /(?:^|[/\\])(?:design-tokens|[^/\\]+\.tokens)\.css$/;

// 하드코딩 시각 값 패턴
const HEX_RE  = /#[0-9a-fA-F]{3,8}\b/;
const FUNC_RE = /\b(?:rgb|rgba|hsl|hsla)\s*\(/;
const PX_RE   = /\b\d+(?:\.\d+)?px\b/;
// Arbitrary Tailwind: 괄호 안에 raw 색상/px 값만 flag
const ARB_RE  = /\[(?:#[0-9a-fA-F]{3,8}|[0-9]+(?:\.\d+)?px|(?:rgb|rgba|hsl|hsla)\([^\]]*\))\]/;

// 줄 끝 면제 주석
const EXEMPT_LINE = /(?:\/\/|\/\*)\s*token-exempt\s*:/;

function findViolations(lines) {
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (EXEMPT_LINE.test(line)) continue;
    if (HEX_RE.test(line) || FUNC_RE.test(line) || PX_RE.test(line) || ARB_RE.test(line)) {
      out.push(`  L${i + 1}: ${line.trimEnd()}`);
    }
  }
  return out;
}

let raw = '';
process.stdin.resume();
process.stdin.setEncoding('utf8');
process.stdin.on('data', chunk => { raw += chunk; });
process.stdin.on('end', () => {
  let input;
  try { input = JSON.parse(raw); } catch { process.exit(0); }

  const { tool_name, tool_input = {} } = input;
  const filePath = String(tool_input.file_path ?? '');

  if (!CHECKED_EXT.test(filePath)) process.exit(0);
  if (EXEMPT_FILE.test(filePath))  process.exit(0);

  let content = '';
  if (tool_name === 'Write') {
    content = String(tool_input.content ?? '');
  } else if (tool_name === 'Edit') {
    content = String(tool_input.new_string ?? '');
  } else if (tool_name === 'MultiEdit') {
    content = (tool_input.edits ?? []).map(e => String(e.new_string ?? '')).join('\n');
  } else {
    process.exit(0);
  }

  const violations = findViolations(content.split('\n'));

  if (violations.length === 0) process.exit(0);

  process.stderr.write(
    `[check-hardcode] 하드코딩 시각 값 감지 — 토큰으로 교체하세요\n` +
    `파일: ${filePath}\n` +
    violations.join('\n') + '\n\n' +
    `힌트:\n` +
    `  색상  → var(--color-*) 또는 bg-primary / text-content 등 토큰 클래스\n` +
    `  간격  → var(--spacing-*) 또는 p-md / gap-lg 등 토큰 클래스\n` +
    `  예외  → 줄 끝에 // token-exempt: <사유> 추가\n` +
    `  SSOT  → src/tokens/design-tokens.css 또는 *.tokens.css (자동 면제)\n`
  );
  process.exit(2);
});
