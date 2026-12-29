// ============================================================
// 🎁 GIFT DATA — EDIT HERE to add or change customer content
// ============================================================
// ============================================================

export interface GiftData {
  senderName?: string;    // Signature at the bottom of the letter (e.g., "your love ✨")
  envelopeImage: string;  // Path inside /public — the envelope image
  birthdayImage: string;  // Path inside /public — the main gift card image
  message: string;        // The New Year message (supports \n for line breaks)
  musicUrl?: string;      // Optional: URL to a background music mp3
  accentColor?: string;   // Optional: custom accent color (default: #fbbf24)
}

// ============================================================
// NEW YEAR GIFT DATA
// ============================================================
const defaultGift: GiftData = {
  senderName: "your love Sedk w tag rask♥️",                            // التوقيع في آخر الرسالة (اختياري)
  envelopeImage: "/images/envelope-aya.png",          // صورة الظرف
  birthdayImage: "/images/birthday-aya.png",          // صورة الهدية النهائية
  accentColor: "#fbbf24",                             // اللون الذهبي الدافئ المتوافق مع ثيم رأس السنة
  musicUrl: "",                                       // رابط الموسيقى هنا
  message: `bma en da awl christmas lena m3 b3d w isa myb’ash el’kher habet a’olk eny baaaamooot fekiii ya loloooo w bahebk rbna ykaleni leki🤣♥️

ahla bnt 3rftha w agmal bnt shoftha w ar’ wahda fe eldonya kolha Merry Christmas my fav lolo w 3o’baaaal kol elmonasbaaat wehna sawa w m3 ba3ddd♥️🐋

You’re my favorite 6 letters😝♥️`,
};

export { defaultGift };
export default defaultGift;