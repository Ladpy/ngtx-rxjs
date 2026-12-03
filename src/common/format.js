const pad = (n) => String(n).padStart(2, '0');

// Accepts a timestamp in seconds or milliseconds
export function toDate(timestamp) {
  const ts = Number(timestamp);
  return new Date(ts < 1e12 ? ts * 1000 : ts);
}

// ЧЧ:ММ ДД.ММ.ГГГГ (or ДД.ММ.ГГ when shortYear is set)
export function formatDateTime(timestamp, shortYear = false) {
  const d = toDate(timestamp);
  const year = shortYear ? String(d.getFullYear()).slice(-2) : d.getFullYear();
  return `${pad(d.getHours())}:${pad(d.getMinutes())} ${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${year}`;
}

export function truncate(text, max = 15) {
  return text.length > max ? `${text.slice(0, max)}...` : text;
}

export function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
