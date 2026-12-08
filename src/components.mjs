import { site } from './site.mjs';

export const button = (text, href, tone='dark') => `<a class="button button-${tone}" href="${href}">${text}</a>`;
export const eyebrow = text => `<p class="eyebrow">${text}</p>`;
export const pageHead = (label, title, description) => `<section class="page-head"><div class="wrap"><nav class="breadcrumb" aria-label="İçerik yolu"><a href="index.html">Ana sayfa</a><span aria-hidden="true">/</span><span>${label}</span></nav>${eyebrow(label)}<h1>${title}</h1><p class="lede">${description}</p></div></section>`;

export function contactBand() {
  return `<section class="contact-band"><div class="wrap contact-band-inner"><div>${eyebrow('İLETİŞİM VE İŞ BİRLİĞİ')}<h2>Birlikte geliştirelim.</h2><p>Mühendislik, araştırma veya dijital ürünler üzerine bir fikriniz varsa konuşalım.</p></div>${button('Bizimle iletişime geçin','iletisim.html','light')}</div></section>`;
}

export function productShowcase({ compact=false }={}) {
  const productTitle = compact ? 'h2' : 'h3';
  const heading = compact ? '' : `<div class="section-heading"><div>${eyebrow('DİJİTAL ÜRÜNLER')}<h2>Dijital ürünlerimiz.</h2></div><p class="section-intro">Belirli kullanıcı ihtiyaçlarına yönelik yazılımlar geliştiriyoruz. YLSY Atlas, başvuru hazırlığını ve bursiyer topluluğunu bir araya getiren ürünümüz.</p></div>`;
  return `<section class="product-section section-space${compact?' product-section-compact':''}"><div class="wrap">${heading}<article class="featured-product"><div class="atlas-identity-panel"><img src="${site.atlas.icon}" width="144" height="144" alt="YLSY Atlas simgesi" decoding="async"><div><span class="product-label">AKADEMİK HAZIRLIK</span><${productTitle}>YLSY Atlas</${productTitle}><p>Ücretsiz başvuru hazırlığı ve bursiyer ağı.</p></div></div><div class="product-copy"><p>${site.atlas.description}</p><ul class="inline-list"><li>Kayıt ve planlama</li><li>Belge araçları</li><li>Atlas Ağı · Mobil</li></ul>${button('YLSY Atlas’ı inceleyin','ylsy-atlas.html','light')}</div></article>${compact?'':'<a class="section-bottom-link" href="urunler.html">Tüm dijital ürünleri inceleyin</a>'}</div></section>`;
}

export const process = () => `<div class="process-list"><article><span>ARAŞTIRMA</span><h3>İhtiyacı ve sınırları anlamak.</h3><p>Kullanım amacını, mevcut yöntemleri ve çözülmesi gereken problemi tanımlıyoruz.</p></article><article><span>GELİŞTİRME</span><h3>Fikri somut bir çözüme taşımak.</h3><p>Kapsamı belirlenmiş prototipler ve yazılım çalışmalarıyla ilerliyoruz.</p></article><article><span>DEĞERLENDİRME</span><h3>Geri bildirimle iyileştirmek.</h3><p>Çalışmalarımızı kullanım deneyimi ve gözlemler doğrultusunda geliştiriyoruz.</p></article></div>`;

const platformMarks = {
  windows: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M2 2h9v9H2zm11 0h9v9h-9zM2 13h9v9H2zm11 0h9v9h-9z"/></svg>',
  play: '<svg viewBox="0 0 24 26" aria-hidden="true" focusable="false"><path fill="#32BBFF" d="M1 1.4v23.2L13 13z"/><path fill="#00D26A" d="M1 1.4 16.3 10 13 13z"/><path fill="#FFCE00" d="m16.3 10 6 3-6 3-3.3-3z"/><path fill="#FF5252" d="M1 24.6 16.3 16 13 13z"/></svg>',
  apple: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M17.05 12.54c.03 3.21 2.82 4.28 2.85 4.3-.02.07-.45 1.53-1.47 3.03-.88 1.29-1.8 2.57-3.24 2.6-1.42.03-1.88-.84-3.5-.84-1.62 0-2.13.81-3.47.87-1.39.05-2.45-1.39-3.33-2.67C3.1 17.2 1.74 12.4 3.57 9.22a5.17 5.17 0 0 1 4.38-2.65c1.37-.03 2.66.93 3.5.93.84 0 2.42-1.15 4.08-.98.7.03 2.65.28 3.91 2.12-.1.06-2.33 1.36-2.3 3.9ZM14.39 4.77c.73-.89 1.22-2.13 1.09-3.36-1.05.04-2.33.7-3.08 1.59-.67.78-1.26 2.04-1.1 3.24 1.17.09 2.36-.6 3.09-1.47Z"/></svg>'
};
export const atlasDownloads = () => `<div class="atlas-downloads" id="indir" aria-label="Ücretsiz indirme seçenekleri">
<a class="platform-download platform-windows" href="https://github.com/meliksahaviation/ylsy_atlas/releases/download/v4.0.4/YLSY-Atlas-v4.0.4-Setup.exe" aria-label="Windows için ücretsiz indir, EXE 4.0.4">${platformMarks.windows}<span><strong>Windows</strong><small>EXE · v4.0.4</small></span></a>
<a class="platform-download" href="https://play.google.com/store/apps/details?id=com.meliksahaviation.ylsyatlas" target="_blank" rel="noopener noreferrer" aria-label="Google Play’de aç">${platformMarks.play}<span><strong>Google Play</strong><small>Android</small></span></a>
<a class="platform-download" href="https://apps.apple.com/app/id6835198121" target="_blank" rel="noopener noreferrer" aria-label="App Store’da aç">${platformMarks.apple}<span><strong>App Store</strong><small>iPhone ve iPad</small></span></a>
</div>`;
