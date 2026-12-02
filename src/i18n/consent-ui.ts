import type { Lang } from './ui';

// Çerez izni banner'ı (AEA/İngiltere/İsviçre saat dilimleri) + alt menü "Çerez ayarları" bağlantısı.
export interface ConsentUi { text: string; accept: string; reject: string; settings: string; privacy: string }

export const CONSENT_UI: Record<Lang, ConsentUi> = {
  en: { text: 'We use Google Analytics cookies to see which pages help sellers. No advertising cookies.', accept: 'Accept', reject: 'Reject', settings: 'Cookie settings', privacy: 'Privacy' },
  tr: { text: 'Hangi sayfaların satıcılara yardımcı olduğunu görmek için Google Analytics çerezleri kullanıyoruz. Reklam çerezi yok.', accept: 'Kabul et', reject: 'Reddet', settings: 'Çerez ayarları', privacy: 'Gizlilik' },
  de: { text: 'Wir verwenden Google-Analytics-Cookies, um zu sehen, welche Seiten Verkäufern helfen. Keine Werbe-Cookies.', accept: 'Akzeptieren', reject: 'Ablehnen', settings: 'Cookie-Einstellungen', privacy: 'Datenschutz' },
  es: { text: 'Usamos cookies de Google Analytics para saber qué páginas ayudan a los vendedores. Sin cookies publicitarias.', accept: 'Aceptar', reject: 'Rechazar', settings: 'Configuración de cookies', privacy: 'Privacidad' },
  fr: { text: 'Nous utilisons des cookies Google Analytics pour savoir quelles pages aident les vendeurs. Aucun cookie publicitaire.', accept: 'Accepter', reject: 'Refuser', settings: 'Paramètres des cookies', privacy: 'Confidentialité' },
  it: { text: 'Usiamo i cookie di Google Analytics per capire quali pagine aiutano i venditori. Nessun cookie pubblicitario.', accept: 'Accetta', reject: 'Rifiuta', settings: 'Impostazioni cookie', privacy: 'Privacy' },
  pt: { text: 'Usamos cookies do Google Analytics para saber quais páginas ajudam os vendedores. Nenhum cookie de publicidade.', accept: 'Aceitar', reject: 'Recusar', settings: 'Configurações de cookies', privacy: 'Privacidade' },
  pl: { text: 'Używamy plików cookie Google Analytics, aby sprawdzać, które strony pomagają sprzedawcom. Bez reklamowych plików cookie.', accept: 'Akceptuję', reject: 'Odrzucam', settings: 'Ustawienia cookie', privacy: 'Prywatność' },
  ja: { text: 'どのページが販売者の役に立っているかを把握するため、Google アナリティクスの Cookie を使用します。広告用 Cookie は使用しません。', accept: '同意する', reject: '拒否する', settings: 'Cookie 設定', privacy: 'プライバシー' },
  ko: { text: '어떤 페이지가 판매자에게 도움이 되는지 파악하기 위해 Google 애널리틱스 쿠키를 사용합니다. 광고 쿠키는 사용하지 않습니다.', accept: '동의', reject: '거부', settings: '쿠키 설정', privacy: '개인정보' },
  zh: { text: '我们使用 Google Analytics Cookie 了解哪些页面对卖家有帮助。不使用广告 Cookie。', accept: '接受', reject: '拒绝', settings: 'Cookie 设置', privacy: '隐私' },
  ar: { text: 'نستخدم ملفات تعريف الارتباط من Google Analytics لمعرفة الصفحات التي تفيد البائعين. لا نستخدم ملفات تعريف ارتباط إعلانية.', accept: 'قبول', reject: 'رفض', settings: 'إعدادات ملفات تعريف الارتباط', privacy: 'الخصوصية' },
  hi: { text: 'कौन-से पेज विक्रेताओं के काम आते हैं, यह जानने के लिए हम Google Analytics कुकी का उपयोग करते हैं। कोई विज्ञापन कुकी नहीं।', accept: 'स्वीकार करें', reject: 'अस्वीकार करें', settings: 'कुकी सेटिंग', privacy: 'गोपनीयता' },
  fa: { text: 'برای اینکه بدانیم کدام صفحه‌ها به فروشندگان کمک می‌کنند، از کوکی‌های Google Analytics استفاده می‌کنیم. کوکی تبلیغاتی نداریم.', accept: 'می‌پذیرم', reject: 'رد می‌کنم', settings: 'تنظیمات کوکی', privacy: 'حریم خصوصی' },
  ur: { text: 'یہ جاننے کے لیے کہ کون سے صفحات فروخت کنندگان کے کام آتے ہیں، ہم Google Analytics کوکیز استعمال کرتے ہیں۔ کوئی اشتہاری کوکی نہیں۔', accept: 'قبول کریں', reject: 'مسترد کریں', settings: 'کوکی کی ترتیبات', privacy: 'رازداری' },
};
