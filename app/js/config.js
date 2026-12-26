// รุ่นเดโมสำหรับให้คนอื่นลอง (tools/build-web.py ตั้งให้เอง): ไม่ต้องเข้าสู่ระบบ ไม่ส่งข้อมูลไปชีต
export const DEMO = false;
// เลขรุ่นแอป แสดงที่หน้าลูกโลก หน้าฉัน และหน้าตั้งค่าของครู · ขึ้นเว็บรอบใหม่ให้เปลี่ยนที่นี่ที่เดียว
export const VERSION = '2.5.1';
export const RELEASED = '26 Dec 2026';
// บรรทัดท้ายแอป เช่น © 2026 SocBite · ครูเอฟ × AI · v2.2 (20 Dec 2026)
export const stamp = (en) => [`© ${RELEASED.slice(-4)} SocBite · ${en ? 'Kruaef' : 'ครูเอฟ'} × AI · `, `v${VERSION} (${RELEASED})`];   // [ข้อความ, เลขรุ่น (เรืองแสงจาง ๆ)]
// ลิงก์ตัวกลางรับข้อมูล (Apps Script ในบัญชีโรงเรียนของครู) ไม่ใช่ลิงก์ชีต เปิดเผยได้
export const API = 'https://script.google.com/macros/s/AKfycbyWvVcuJpkcWD8SGUtxMMrnq2_NbKU_VJl5Qv6hxGgtpUukdb-J7_prZRip6LWzcVT9/exec';
