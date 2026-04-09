import CryptoJS from 'crypto-js';
import bcrypt from 'bcryptjs';

export const hashTools = {
  sha256: (text: string) => CryptoJS.SHA256(text).toString(),
  md5: (text: string) => CryptoJS.MD5(text).toString(),
  // Bcrypt butuh salt. Kita pakai standar 10 rounds.
  bcryptHash: (text: string) => {
    const salt = bcrypt.genSaltSync(10);
    return bcrypt.hashSync(text, salt);
  }
};