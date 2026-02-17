
export const toArabicDigits = (num: number | string): string => {
  const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return num.toString().replace(/\d/g, (digit) => arabicDigits[parseInt(digit)]);
};

export const toPercentArabic = (num: number): string => {
  return `${toArabicDigits(num)}٪`;
};
