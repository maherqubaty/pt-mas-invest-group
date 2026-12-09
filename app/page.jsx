 "use client";

import { useMemo, useState } from "react";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Menu, MessageCircle, X } from "lucide-react";
import { ExportTicker } from "../components/SiteChrome";
import { MediaImage } from "../components/MediaSlot";
import { useSiteLanguage } from "../components/LanguageProvider";
import { sitePath } from "../components/sitePath";

const PHONE = "6281227921020";
const EMAIL = "info@ptmasinvestgroup.com";
const ADDRESS = "PT MAS INVEST GROUP, Jalan Raya Juwana Pati, RT.1/RW.1, Ds. Gadingrejo, Juwana (Depan Gapura Gempol), Kabupaten Pati, Jawa Tengah, Indonesia 59185";
const SECOND_ADDRESS = "PT MAS INVEST GROUP, Jl. Kudus - Cengkalsewu, Pengingwangi, Kasiyan, Kec. Sukolilo, Kabupaten Pati, Jawa Tengah 59172, Indonesia";
const MAP = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(ADDRESS);

const copy = {
  id: {
    nav: ["Beranda", "Tentang", "Produk", "Galeri", "Blog", "Kontak"],
    eyebrow: "NATURAL COCONUT SHELL CHARCOAL",
    title: "Arang alami,\ndari tempurung kelapa.",
    intro: "Arang alami yang dibuat dari tempurung kelapa, tersedia dalam bentuk kubus, heksagonal, dan arang BBQ. Hubungi kami untuk detail produk dan penawaran harga.",
    explore: "Jelajahi produk", contact: "Hubungi kami",
    scroll: "GULIR UNTUK MENJELAJAHI",
    aboutTag: "TENTANG PERUSAHAAN", aboutTitle: "Berfokus pada arang\ntempurung kelapa alami.",
    aboutText: "PT MAS INVEST GROUP menyediakan arang alami berbahan tempurung kelapa dalam beberapa bentuk untuk kebutuhan pelanggan dan mitra bisnis. Hubungi kami untuk informasi produk dan penawaran.",
    stat1: "Kategori produk", stat2: "Lokasi perusahaan", stat3: "Saluran pertanyaan",
    productsTag: "PILIHAN PRODUK", productsTitle: "Produk arang kami", productsText: "Pilih kategori produk dan hubungi kami untuk detail spesifikasi, ketersediaan, dan penawaran.",
    cube: "Briket kotak tempurung kelapa", hex: "Briket heksagonal tempurung kelapa", shell: "Tempurung kelapa alami", bbq: "Arang tempurung kelapa untuk BBQ", quote: "Minta penawaran",
    size: "Ukuran kemasan", details: "Tanyakan detail",
    processTag: "KEMITRAAN & LAYANAN", processTitle: "Mulai percakapan bisnis.",
    processText: "Sampaikan kebutuhan Anda melalui WhatsApp atau email. Tim kami dapat membantu pertanyaan produk dan permintaan penawaran.",
    step1: "Pilih produk", step1d: "Tentukan kategori dan ukuran yang ingin ditanyakan.",
    step2: "Kirim pertanyaan", step2d: "Hubungi kami melalui WhatsApp atau email.",
    step3: "Diskusikan kebutuhan", step3d: "Lanjutkan pembahasan spesifikasi dan penawaran dengan tim kami.",
    contactTag: "HUBUNGI KAMI", contactTitle: "Mari bicarakan\nkebutuhan Anda.", contactText: "Untuk pertanyaan produk, permintaan penawaran, dan peluang kerja sama, silakan hubungi kami.",
    whatsapp: "Chat WhatsApp", email: "Kirim email", address: "Alamat perusahaan", map: "Buka Google Maps",
    footer: "Natural Coconut Shell Charcoal", rights: "Hak cipta dilindungi.",
    menu: "Menu"
  },
  en: {
    nav: ["Home", "About", "Products", "Gallery", "Blog", "Contact"],
    eyebrow: "NATURAL COCONUT SHELL CHARCOAL",
    title: "Natural charcoal,\nfrom coconut shells.",
    intro: "Natural charcoal made from coconut shells, available in cube, hexagonal, and BBQ forms. Contact us for product details and quotation requests.",
    explore: "Explore products", contact: "Contact us",
    scroll: "SCROLL TO EXPLORE",
    aboutTag: "ABOUT THE COMPANY", aboutTitle: "Focused on natural\ncoconut shell charcoal.",
    aboutText: "PT MAS INVEST GROUP supplies natural coconut-shell charcoal in different forms for customers and business partners. Contact us for product information and quotation requests.",
    stat1: "Product categories", stat2: "Company location", stat3: "Inquiry channels",
    productsTag: "OUR PRODUCTS", productsTitle: "Our charcoal products", productsText: "Choose a product category and contact us for specifications, availability, and quotations.",
    cube: "Coconut shell square briquettes", hex: "Coconut shell hexagonal briquettes", shell: "Natural coconut shells", bbq: "Coconut shell BBQ charcoal", quote: "Request a quote",
    size: "Pack size", details: "Ask for details",
    processTag: "PARTNERSHIP & SERVICE", processTitle: "Start a business conversation.",
    processText: "Tell us what you need through WhatsApp or email. Our team can assist with product inquiries and quotation requests.",
    step1: "Choose a product", step1d: "Select the category and pack size you want to ask about.",
    step2: "Send an inquiry", step2d: "Contact us through WhatsApp or email.",
    step3: "Discuss your needs", step3d: "Continue discussing specifications and quotations with our team.",
    contactTag: "GET IN TOUCH", contactTitle: "Let's discuss\nyour requirements.", contactText: "For product inquiries, quotation requests, and business opportunities, please contact us.",
    whatsapp: "Chat on WhatsApp", email: "Send an email", address: "Company address", map: "Open Google Maps",
    footer: "Natural Coconut Shell Charcoal", rights: "All rights reserved.",
    menu: "Menu"
  },
  ar: {
    nav: ["الرئيسية", "من نحن", "المنتجات", "المعرض", "المدونة", "اتصل بنا"],
    eyebrow: "فحم طبيعي من قشر جوز الهند",
    title: "فحم طبيعي،\nمن قشر جوز الهند.",
    intro: "فحم طبيعي مصنوع من قشر جوز الهند، متوفر بأشكال رباعية وسداسية وفحم للشواء. تواصلوا معنا لمعرفة تفاصيل المنتجات وطلب عرض سعر.",
    explore: "استكشف المنتجات", contact: "تواصل معنا",
    scroll: "مرّر لاستكشاف الموقع",
    aboutTag: "عن الشركة", aboutTitle: "متخصصون في الفحم\nالطبيعي من قشر جوز الهند.",
    aboutText: "توفر شركة PT MAS INVEST GROUP الفحم الطبيعي المصنوع من قشر جوز الهند بأشكال متعددة لتلبية احتياجات العملاء وشركاء الأعمال. تواصلوا معنا لمعرفة التفاصيل وطلب عرض سعر.",
    stat1: "فئات المنتجات", stat2: "موقع الشركة", stat3: "قنوات التواصل",
    productsTag: "منتجاتنا", productsTitle: "منتجات الفحم", productsText: "اختر فئة المنتج وتواصل معنا لمعرفة المواصفات والتوفر وطلب عرض سعر.",
    cube: "فحم قشر جوز الهند الرباعي", hex: "فحم قشر جوز الهند السداسي", shell: "قشر جوز الهند الطبيعي", bbq: "فحم قشر جوز الهند للشواء", quote: "اطلب عرض سعر",
    size: "حجم العبوة", details: "استفسر عن التفاصيل",
    processTag: "الشراكة والخدمات", processTitle: "لنبدأ محادثة عمل.",
    processText: "أرسل احتياجاتك عبر واتساب أو البريد الإلكتروني، وسيساعدك فريقنا في استفسارات المنتجات وطلبات عروض الأسعار.",
    step1: "اختر المنتج", step1d: "حدد الفئة والحجم الذي ترغب في الاستفسار عنه.",
    step2: "أرسل استفسارك", step2d: "تواصل معنا عبر واتساب أو البريد الإلكتروني.",
    step3: "ناقش احتياجاتك", step3d: "تابع مناقشة المواصفات وعرض السعر مع فريقنا.",
    contactTag: "تواصل معنا", contactTitle: "دعنا نناقش\nاحتياجاتك.", contactText: "لاستفسارات المنتجات وطلبات عروض الأسعار وفرص التعاون، يرجى التواصل معنا.",
    whatsapp: "تواصل عبر واتساب", email: "أرسل بريداً إلكترونياً", address: "عنوان الشركة", map: "افتح خرائط Google",
    footer: "فحم طبيعي من قشر جوز الهند", rights: "جميع الحقوق محفوظة.",
    menu: "القائمة"
  }
};

function waLink(message = "Hello PT MAS INVEST GROUP, I would like to request product information and a quotation.") {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}

function CharcoalCube({ className = "" }) {
  return <div className={`cube-scene ${className}`} aria-hidden="true"><div className="cube"><i/><i/><i/><i/><i/><i/></div></div>;
}

export default function Home() {
  const {lang,setLang}=useSiteLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[lang];
  const rtl = lang === "ar";
  const navLinks = ["/", "/about", "/products", "/gallery", "/blog", "/contact"];
  const productItems = useMemo(() => [
    { id: "shell", label: "", kind: "shell", image: "/uploads/products/coconut-shells.jpg" },
    { id: "square", label: "2.2 kg • 2.5 kg • 2.6 kg", kind: "cube", image: "/images/real-products/coconut-charcoal-cubes.jpg" },
    { id: "hex", label: "", kind: "hex", image: "/uploads/products/hexagonal-briquettes.jpg" },
    { id: "bbq", label: "BBQ", kind: "bbq", image: "/uploads/products/bbq-charcoal.jpg" }
  ], []);

  return (
    <main dir={rtl ? "rtl" : "ltr"} className={rtl ? "site rtl" : "site"}>
      <header className="header">
        <a className="brand" href="#home" aria-label="PT MAS INVEST GROUP home">
          <img src={sitePath("/company-logo.webp")} alt="PT MAS INVEST GROUP logo" />
          <span><b>PT MAS INVEST GROUP</b><small>NATURAL COCONUT SHELL CHARCOAL</small></span>
        </a>
        <nav className={menuOpen ? "nav open" : "nav"}>
          {t.nav.map((item, i) => <a key={item} href={sitePath(navLinks[i])} onClick={() => setMenuOpen(false)}>{item}</a>)}
        </nav>
        <div className="header-actions">
          <div className="language" aria-label="Choose language">
            {["en", "ar"].map(x => <button key={x} className={lang === x ? "active" : ""} onClick={() => setLang(x)}>{x.toUpperCase()}</button>)}
          </div>
          <a className="header-cta" href={waLink()} target="_blank" rel="noreferrer"><MessageCircle size={16}/><span>{t.contact}</span></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <ExportTicker lang={lang}/>
      <section id="home" className="hero">
        <div className="hero-grid"/>
        <div className="hero-glow glow-one"/>
        <div className="hero-glow glow-two"/>
        <div className="hero-content">
          <div className="eyebrow"><span/> {t.eyebrow}</div>
          <h1>{t.title.split("\n").map((line, i) => <span key={i}>{line}<br/></span>)}</h1>
          <p>{t.intro}</p>
          <div className="hero-buttons">
            <a className="btn btn-primary" href="#products">{t.explore}<ArrowUpRight size={18}/></a>
            <a className="btn btn-outline" href={waLink()} target="_blank" rel="noreferrer"><MessageCircle size={17}/>{t.contact}</a>
          </div>
          <div className="hero-foot"><span className="scroll-line"/>{t.scroll}</div>
        </div>
        <div className="hero-art">
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="hero-product-halo"/>
          <div className="hero-cinematic-gallery">
            {productItems.map((item, index) => <div className={`hero-image-card hero-image-${index + 1}`} key={item.id}>
              <MediaImage src={item.image} alt={item.kind === "shell" ? "Natural coconut shells" : item.kind === "cube" ? "Square coconut shell charcoal briquettes" : item.kind === "hex" ? "Hexagonal coconut shell charcoal briquettes" : "Coconut shell BBQ charcoal"} title="Add product photo" path={item.image}/>
              <span>{["COCONUT SHELLS", "SQUARE BRIQUETTES", "HEXAGONAL BRIQUETTES", "BBQ CHARCOAL"][index]}</span>
            </div>)}
          </div>
          <div className="art-label"><span>01 / 04</span><b>NATURAL COCONUT SHELL CHARCOAL</b></div>
          <div className="vertical-label">PT MAS INVEST GROUP — INDONESIA</div>
        </div>
        <div className="hero-bottom"><span>01</span><span className="bottom-rule"/><span>04</span></div>
      </section>

      <section id="about" className="section about-section">
        <div className="section-kicker">{t.aboutTag}</div>
        <div className="about-layout">
          <h2>{t.aboutTitle}</h2>
          <div className="about-copy"><p>{t.aboutText}</p><a className="text-link" href="#contact">{t.contact}<ArrowUpRight size={17}/></a></div>
        </div>
        <div className="stats">
          <div><strong>04</strong><span>{t.stat1}</span></div>
          <div><strong>PATI</strong><span>{t.stat2}</span></div>
          <div><strong>24/7</strong><span>{t.stat3}</span></div>
        </div>
      </section>

      <section id="products" className="section products-section">
        <div className="section-heading">
          <div><div className="section-kicker">{t.productsTag}</div><h2>{t.productsTitle}</h2></div>
          <p>{t.productsText}</p>
        </div>
        <div className="product-grid">
          {productItems.map((item, index) => (
            <article className={`product-card product-${item.kind}`} key={item.id}>
              <div className="product-visual">
                <span className="product-number">0{index + 1}</span><span className="ember-layer" aria-hidden="true"/>
                <MediaImage className="product-photo" src={item.image} alt={item.kind === "shell" ? "Natural coconut shells" : item.kind === "cube" ? "Square coconut shell charcoal briquettes" : item.kind === "hex" ? "Hexagonal coconut shell charcoal briquettes" : "Coconut shell BBQ charcoal"} title="Add product photo" path={item.image}/>
                <span className="product-badge">{item.kind === "shell" ? "NATURAL COCONUT SHELL" : item.kind === "cube" ? "SQUARE BRIQUETTES" : item.kind === "hex" ? "HEXAGONAL BRIQUETTES" : "COCONUT SHELL BBQ"}</span>
              </div>
              <div className="product-info">
                <div><h3>{item.kind === "shell" ? t.shell : item.kind === "cube" ? t.cube : item.kind === "hex" ? t.hex : t.bbq}</h3><p>{item.kind === "cube" ? `${t.size}: ${item.label}` : t.details}</p></div>
                <a href={waLink(`Hello PT MAS INVEST GROUP, I am interested in ${item.kind === "shell" ? "natural coconut shells" : item.kind === "cube" ? `square coconut shell charcoal briquettes, ${item.label}` : item.kind === "hex" ? "hexagonal coconut shell charcoal briquettes" : "coconut shell BBQ charcoal"}. Please send product details and a quotation.`)} target="_blank" rel="noreferrer" aria-label={t.quote}><ArrowUpRight/></a>
              </div>
              <div className="product-quote">{t.quote}</div>
            </article>
          ))}
        </div>
        <p className="price-note">{lang === "ar" ? "الأسعار متاحة عند الطلب عبر واتساب أو البريد الإلكتروني." : lang === "en" ? "Pricing is available upon request via WhatsApp or email." : "Harga tersedia berdasarkan permintaan melalui WhatsApp atau email."}</p>
      </section>

      <section id="process" className="section process-section">
        <div className="process-top"><div><div className="section-kicker">{t.processTag}</div><h2>{t.processTitle}</h2></div><p>{t.processText}</p></div>
        <div className="steps">
          {[t.step1, t.step2, t.step3].map((s, i) => <div className="step" key={s}><span>0{i+1}</span><h3>{s}</h3><p>{[t.step1d,t.step2d,t.step3d][i]}</p></div>)}
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-orb"/>
        <div className="contact-main"><div className="section-kicker">{t.contactTag}</div><h2>{t.contactTitle}</h2><p>{t.contactText}</p>
          <div className="contact-buttons">
            <a className="btn btn-primary" href={waLink()} target="_blank" rel="noreferrer"><MessageCircle size={18}/>{t.whatsapp}</a>
            <a className="btn btn-outline" href={`mailto:${EMAIL}?subject=${encodeURIComponent("Product inquiry - PT MAS INVEST GROUP")}`}><Mail size={18}/>{t.email}</a>
          </div>
        </div>
        <div className="contact-details">
          <div><MapPin/><span><b>{t.address}</b><small>{ADDRESS}<br />{SECOND_ADDRESS}</small><a href={MAP} target="_blank" rel="noreferrer">{t.map}<ArrowUpRight size={14}/></a></span></div>
          <div><MessageCircle/><span><b>WhatsApp</b><small>+62 812-2792-1020</small><a href={waLink()} target="_blank" rel="noreferrer">wa.me/{PHONE}<ArrowUpRight size={14}/></a></span></div>
          <div><Mail/><span><b>Email</b><small>{EMAIL}</small><a href={`mailto:${EMAIL}`}>{t.email}<ArrowUpRight size={14}/></a></span></div>
        </div>
      </section>

      <section className="map-section">
        <div className="map-heading"><div className="section-kicker">FIND US</div><h2>{lang === "ar" ? "موقع الشركة" : lang === "en" ? "Our location" : "Lokasi kami"}</h2></div>
        <div className="map-frame"><iframe title="PT MAS INVEST GROUP location map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`}/></div>
      </section>

      <footer className="footer footer-expanded">
        <div className="footer-company"><a className="brand footer-brand" href={sitePath("/")}><img src={sitePath("/company-logo.webp")} alt="PT MAS INVEST GROUP logo"/><span><b>PT MAS INVEST GROUP</b><small>{t.footer}</small></span></a><p>Natural coconut shell charcoal briquettes for shisha and BBQ markets. Contact our team for product specifications and export inquiries.</p></div>
        <div className="footer-links"><b>{lang === "ar" ? "تصفح" : "Explore"}</b>{t.nav.map((label,i)=><a key={label} href={sitePath(navLinks[i])}>{label}</a>)}</div>
        <div className="footer-contact"><b>{lang === "ar" ? "التواصل" : "Contact"}</b><span>+62 812-2792-1020</span><a href="mailto:info@ptmasinvestgroup.com">info@ptmasinvestgroup.com</a><span>{ADDRESS}</span><span>{SECOND_ADDRESS}</span></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} PT MAS INVEST GROUP. {t.rights}</span><a href="#home" className="back-top"><ArrowUp size={16}/> TOP</a></div>
      </footer>
      <a className="whatsapp-float" href={waLink()} target="_blank" rel="noreferrer" aria-label="Chat with PT MAS INVEST GROUP on WhatsApp"><MessageCircle size={27}/><span>WhatsApp</span></a>
    </main>
  );
}
