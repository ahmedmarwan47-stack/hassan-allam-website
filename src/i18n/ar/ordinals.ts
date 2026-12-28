// Feminine Arabic ordinals ("المجاورة الأولى", "المجاورة الثانية عشرة"), for
// numbering a project's villages on the Arabic pages instead of "07".
const UNITS = ["", "الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة", "الثامنة", "التاسعة"];
const TEENS = ["", "الحادية", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة", "الثامنة", "التاسعة"];
const TENS = ["", "", "العشرون", "الثلاثون"];

export function arOrdinal(n: number): string {
  if (n >= 1 && n <= 9) return UNITS[n];
  if (n === 10) return "العاشرة";
  if (n > 10 && n < 20) return `${TEENS[n - 10]} عشرة`;
  if (n >= 20 && n < 40) {
    const t = TENS[Math.floor(n / 10)];
    const u = n % 10;
    return u ? `${TEENS[u]} و${t}` : t;
  }
  return String(n);
}
