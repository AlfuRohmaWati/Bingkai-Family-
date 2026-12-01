/* ==========================================================
   BINGKAI FAMILY - FIREBASE CONFIGURATION
   ----------------------------------------------------------
   Arsitektur yang dipakai (Spark plan / gratis):
     - Firebase Authentication  : login admin (email/password)
     - Realtime Database        : simpan metadata + foto (base64)
     - Firebase Storage         : TIDAK DIPAKAI (butuh Blaze plan)

   Ganti nilai di bawah ini dengan konfigurasi Firebase project
   milikmu. Lihat README-FIREBASE.md untuk panduan mendapatkan
   nilai-nilai ini dari Firebase Console.

   Pakai Firebase Modular SDK v10+ (via ESM CDN).
   ========================================================== */

const firebaseConfig = {
  apiKey: "AIzaSyAItulM_Iy7y7iu7RFhUVQ-jAflEeJ4GiQ",
  authDomain: "bingkai-family-alfu.firebaseapp.com",
  databaseURL: "https://bingkai-family-alfu-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "bingkai-family-alfu",
  storageBucket: "bingkai-family-alfu.firebasestorage.app",
  messagingSenderId: "55615884157",
  appId: "1:55615884157:web:177fd216900e05c39c1a14"
};

export { firebaseConfig };
