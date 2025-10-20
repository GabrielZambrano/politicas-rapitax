// Configuración de Firebase - Variables de entorno
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const FIREBASE_CONFIG = {
  apiKey: process.env.FIREBASE_API_KEY || "AIzaSyBS7vRyLTDFw10mX2N-6lPFqv6ii1noFZc",
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || "rapitax-6cc45.firebaseapp.com",
  projectId: process.env.FIREBASE_PROJECT_ID || "rapitax-6cc45",
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "rapitax-6cc45.firebasestorage.app",
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "1003206050213",
  appId: process.env.FIREBASE_APP_ID || "1:1003206050213:web:0f315b52c84ee412fea84c",
    measurementId: process.env.FIREBASE_MEASUREMENT_ID || "G-68ZN7E5TJG"
  };

// Configuración de la empresa
const COMPANY_CONFIG = {
  name: process.env.COMPANY_NAME || "Rapitax",
  phone: process.env.COMPANY_PHONE || "+593998848340",
  email: process.env.COMPANY_EMAIL || "info@rapitax.com",
  address: process.env.COMPANY_ADDRESS || "Ecuador"
};

// Exportar configuración
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { FIREBASE_CONFIG, COMPANY_CONFIG };
}
