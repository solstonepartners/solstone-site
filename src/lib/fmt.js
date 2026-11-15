// 대괄호로 시작하는 값 = 아직 채우지 않은 자리 (미리보기에서 노란색으로 표시)
export const isPh = (v) => typeof v === 'string' && v.trim().startsWith('[');
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// **굵게**, *강조*, 줄바꿈 지원
export const rich = (s) =>
  esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/\n/g, '<br>');
export const phRich = (s) => (isPh(s) ? `<span class="ph">${rich(s)}</span>` : rich(s));
export const dday = (end) => {
  const d = Math.ceil((Date.parse(end) - Date.now()) / 864e5);
  return Number.isFinite(d) ? d : null;
};
