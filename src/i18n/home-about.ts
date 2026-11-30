import type { Lang } from './ui';

interface AboutBlock {
  h2: string;
  p: string;
  updated: string;
  by: string;
}

export const ABOUT_BLOCK: Record<Lang, AboutBlock> = {
  en: {
    h2: 'What is photoZseo?',
    p: 'photoZseo is an iPhone and iPad app that prepares product photos for online selling. It resizes and compresses images to the size rules of 46 marketplaces, removes backgrounds, and writes SEO filenames, titles, descriptions and alt text. A companion Chrome extension fixes images on the web. It is built for independent sellers.',
    updated: 'Last updated',
    by: 'By the photoZseo team',
  },
  tr: {
    h2: 'photoZseo nedir?',
    p: 'photoZseo, ürün fotoğraflarını online satışa hazırlayan bir iPhone ve iPad uygulamasıdır. Görselleri 46 pazar yerinin boyut kurallarına göre yeniden boyutlandırır ve sıkıştırır, arka planı kaldırır, SEO dosya adı, başlık, açıklama ve alt metin yazar. Yardımcı Chrome eklentisi web üzerindeki görselleri düzeltir. Bağımsız satıcılar için geliştirilmiştir.',
    updated: 'Son güncelleme',
    by: 'photoZseo ekibi',
  },
  zh: {
    h2: '什么是 photoZseo？',
    p: 'photoZseo 是一款 iPhone 和 iPad 应用，用于为在线销售准备商品照片。它会按 46 个电商平台的尺寸规则调整并压缩图片，去除背景，并生成 SEO 文件名、标题、描述和替代文本。配套的 Chrome 扩展可修复网页上的图片。它专为独立卖家打造。',
    updated: '最后更新',
    by: 'photoZseo 团队',
  },
  es: {
    h2: '¿Qué es photoZseo?',
    p: 'photoZseo es una app para iPhone y iPad que prepara fotos de producto para vender online. Redimensiona y comprime las imágenes según las reglas de tamaño de 46 marketplaces, elimina fondos y escribe nombres de archivo, títulos, descripciones y texto alternativo SEO. Una extensión de Chrome complementaria corrige imágenes en la web. Está pensada para vendedores independientes.',
    updated: 'Última actualización',
    by: 'Por el equipo de photoZseo',
  },
  de: {
    h2: 'Was ist photoZseo?',
    p: 'photoZseo ist eine iPhone- und iPad-App, die Produktfotos für den Online-Verkauf vorbereitet. Sie ändert Größe und Kompression der Bilder nach den Größenregeln von 46 Marktplätzen, entfernt Hintergründe und erstellt SEO-Dateinamen, Titel, Beschreibungen und Alt-Texte. Eine ergänzende Chrome-Erweiterung korrigiert Bilder im Web. Sie ist für unabhängige Verkäufer gemacht.',
    updated: 'Zuletzt aktualisiert',
    by: 'Vom photoZseo-Team',
  },
  ja: {
    h2: 'photoZseo とは？',
    p: 'photoZseo は、オンライン販売向けに商品写真を整える iPhone・iPad アプリです。46 のマーケットプレイスのサイズ規定に合わせて画像をリサイズ・圧縮し、背景を除去し、SEO 用のファイル名・タイトル・説明文・代替テキストを作成します。補助の Chrome 拡張機能はウェブ上の画像を修正します。個人販売者向けに作られています。',
    updated: '最終更新',
    by: 'photoZseo チーム',
  },
  pt: {
    h2: 'O que é o photoZseo?',
    p: 'O photoZseo é um app para iPhone e iPad que prepara fotos de produto para vender online. Ele redimensiona e comprime as imagens conforme as regras de tamanho de 46 marketplaces, remove fundos e escreve nomes de arquivo, títulos, descrições e texto alternativo para SEO. Uma extensão complementar do Chrome corrige imagens na web. Foi feito para vendedores independentes.',
    updated: 'Última atualização',
    by: 'Pela equipe photoZseo',
  },
  hi: {
    h2: 'photoZseo क्या है?',
    p: 'photoZseo एक iPhone और iPad ऐप है जो ऑनलाइन बिक्री के लिए प्रोडक्ट फ़ोटो तैयार करता है। यह 46 मार्केटप्लेस के आकार नियमों के अनुसार इमेज का साइज़ बदलता और कंप्रेस करता है, बैकग्राउंड हटाता है, और SEO फ़ाइल नाम, शीर्षक, विवरण और ऑल्ट टेक्स्ट लिखता है। साथ में दिया गया Chrome एक्सटेंशन वेब पर इमेज ठीक करता है। यह स्वतंत्र विक्रेताओं के लिए बनाया गया है।',
    updated: 'अंतिम अपडेट',
    by: 'photoZseo टीम द्वारा',
  },
  ur: {
    h2: 'photoZseo کیا ہے؟',
    p: 'photoZseo ایک iPhone اور iPad ایپ ہے جو آن لائن فروخت کے لیے پروڈکٹ تصاویر تیار کرتی ہے۔ یہ 46 مارکیٹ پلیسز کے سائز کے اصولوں کے مطابق تصاویر کا سائز بدلتی اور کمپریس کرتی ہے، پس منظر ہٹاتی ہے، اور SEO فائل نام، عنوان، تفصیل اور آلٹ ٹیکسٹ لکھتی ہے۔ ساتھ دی گئی Chrome ایکسٹینشن ویب پر تصاویر درست کرتی ہے۔ یہ آزاد بیچنے والوں کے لیے بنائی گئی ہے۔',
    updated: 'آخری اپڈیٹ',
    by: 'photoZseo ٹیم کی طرف سے',
  },
  ar: {
    h2: 'ما هو photoZseo؟',
    p: 'photoZseo تطبيق لأجهزة iPhone وiPad يجهّز صور المنتجات للبيع عبر الإنترنت. يغيّر حجم الصور ويضغطها وفق قواعد الأحجام في 46 سوقًا إلكترونيًا، ويزيل الخلفيات، ويكتب أسماء ملفات وعناوين وأوصافًا ونصوصًا بديلة لتحسين محركات البحث. وتصلح إضافة Chrome المرافقة الصور على الويب. صُمّم للبائعين المستقلين.',
    updated: 'آخر تحديث',
    by: 'من فريق photoZseo',
  },
  fa: {
    h2: 'photoZseo چیست؟',
    p: 'photoZseo یک برنامهٔ iPhone و iPad است که عکس‌های محصول را برای فروش آنلاین آماده می‌کند. اندازه و حجم تصاویر را طبق قوانین اندازهٔ ۴۶ بازارچه تغییر می‌دهد، پس‌زمینه را حذف می‌کند و نام فایل، عنوان، توضیح و متن جایگزین سئو می‌نویسد. افزونهٔ همراه Chrome تصاویر را در وب اصلاح می‌کند. این برنامه برای فروشندگان مستقل ساخته شده است.',
    updated: 'آخرین به‌روزرسانی',
    by: 'از تیم photoZseo',
  },
  ko: {
    h2: 'photoZseo란?',
    p: 'photoZseo는 온라인 판매용 상품 사진을 준비해 주는 iPhone·iPad 앱입니다. 46개 마켓플레이스의 크기 규정에 맞춰 이미지 크기를 조정하고 압축하며, 배경을 제거하고, SEO 파일명·제목·설명·대체 텍스트를 작성합니다. 함께 제공되는 Chrome 확장 프로그램은 웹의 이미지를 바로잡습니다. 개인 판매자를 위해 만들어졌습니다.',
    updated: '최종 업데이트',
    by: 'photoZseo 팀',
  },
  fr: {
    h2: 'Qu’est-ce que photoZseo ?',
    p: 'photoZseo est une application iPhone et iPad qui prépare les photos de produits pour la vente en ligne. Elle redimensionne et compresse les images selon les règles de taille de 46 places de marché, supprime les arrière-plans et rédige des noms de fichier, titres, descriptions et textes alternatifs SEO. Une extension Chrome complémentaire corrige les images sur le web. Elle est conçue pour les vendeurs indépendants.',
    updated: 'Dernière mise à jour',
    by: 'Par l’équipe photoZseo',
  },
  it: {
    h2: 'Che cos’è photoZseo?',
    p: 'photoZseo è un’app per iPhone e iPad che prepara le foto dei prodotti per la vendita online. Ridimensiona e comprime le immagini secondo le regole di dimensione di 46 marketplace, rimuove gli sfondi e scrive nomi di file, titoli, descrizioni e testi alternativi SEO. Un’estensione Chrome complementare corregge le immagini sul web. È pensata per i venditori indipendenti.',
    updated: 'Ultimo aggiornamento',
    by: 'Dal team photoZseo',
  },
  pl: {
    h2: 'Czym jest photoZseo?',
    p: 'photoZseo to aplikacja na iPhone’a i iPada, która przygotowuje zdjęcia produktów do sprzedaży online. Zmienia rozmiar i kompresuje obrazy zgodnie z zasadami rozmiarów 46 marketplace’ów, usuwa tła oraz tworzy nazwy plików, tytuły, opisy i teksty alternatywne SEO. Towarzyszące rozszerzenie Chrome poprawia obrazy w sieci. Powstała dla niezależnych sprzedawców.',
    updated: 'Ostatnia aktualizacja',
    by: 'Zespół photoZseo',
  },
};
