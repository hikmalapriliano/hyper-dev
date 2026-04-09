// src/utils/converter.ts

/**
 * Fungsi untuk mengubah Pixels (px) ke REM (rem)
 * @param px - Nilai dalam pixel
 * @param base - Ukuran font dasar (default browser adalah 16)
 */
export const pxToRem = (px: number, base: number = 16): string => {
  if (!px || isNaN(px) || px === 0) return "0";
  
  // Rumus: px / base
  const result = px / base;
  
  // toFixed(3) membatasi 3 angka di belakang koma agar tidak terlalu panjang
  // replace(/\.?0+$/, "") menghapus angka 0 yang tidak perlu di akhir desimal
  return result.toFixed(3).replace(/\.?0+$/, "");
};

/**
 * Fungsi untuk mengubah REM (rem) ke Pixels (px)
 * @param rem - Nilai dalam rem
 * @param base - Ukuran font dasar
 */
export const remToPx = (rem: number, base: number = 16): string => {
  if (!rem || isNaN(rem) || rem === 0) return "0";
  
  // Rumus: rem * base
  const result = rem * base;
  
  // Pixel biasanya dibulatkan karena tidak ada "setengah pixel" di layar standar
  return Math.round(result).toString();
};