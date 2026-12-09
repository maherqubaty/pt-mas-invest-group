
"use client";

import { PageShell } from "../../components/SiteChrome";
import { sitePath } from "../../components/sitePath";
import { useSiteLanguage } from "../../components/LanguageProvider";
import { MediaImage, VideoSlot } from "../../components/MediaSlot";

const realImages = [
  ["Coconut charcoal cubes", "Real square coconut shell charcoal briquettes supplied for the website.", "/images/real-products/coconut-charcoal-cubes.jpg"],
  ["Al Mohajir master carton", "Supplied master carton photograph.", "/images/real-products/al-mohajir-master-carton.jpg"],
  ["1 kg retail carton", "Supplied 1 kg carton photograph.", "/images/real-products/al-mohajir-1kg-carton.jpg"],
  ["500 g retail carton", "Supplied 500 g carton photograph.", "/images/real-products/al-mohajir-500g-carton.jpg"]
];

const factorySlots = [
  ["Production facility", "Wide view of the real company factory", "/uploads/gallery/factory-wide.jpg"],
  ["Briquette pressing line", "Your production and pressing equipment", "/uploads/gallery/press-line.jpg"],
  ["Pressed briquettes", "Rows of briquettes after pressing", "/uploads/gallery/pressed-briquettes.jpg"],
  ["Shape consistency", "Product dimensions and shape inspection", "/uploads/gallery/quality-check.jpg"],
  ["Raw material", "Coconut shell raw material", "/uploads/gallery/raw-material.jpg"],
  ["Packing and export", "Cartons and export preparation", "/uploads/gallery/packing-export.jpg"]
];

export default function GalleryPage() {
  const { lang } = useSiteLanguage();
  const ar = lang === "ar";

  return (
    <PageShell>
      <section className="page-hero">
        <div className="section-kicker">
          {ar ? "المعرض" : "GALLERY"}
        </div>

        <h1>
          {ar ? (
            <>
              المنتجات و
              <br />
              <span>معرض الإنتاج</span>
            </>
          ) : (
            <>
              PRODUCT &
              <br />
              <span>PRODUCTION GALLERY</span>
            </>
          )}
        </h1>

        <p>
          {ar
            ? "نظرة أقرب على فحم قشور جوز الهند وأشكال القوالب والتغليف وتجهيز الإنتاج."
            : "A closer look at coconut shell charcoal, briquette profiles, packaging and production preparation."}
        </p>

        <div className="breadcrumb">
          <a href={sitePath("/")}>
            {ar ? "الرئيسية" : "Home"}
          </a>{" "}
          / {ar ? "المعرض" : "Gallery"}
        </div>
      </section>

      <section className="section gallery-section">
        <div className="section-heading">
          <div>
            <div className="section-kicker">
              {ar ? "صور المنتجات الحقيقية" : "REAL PRODUCT PHOTOS"}
            </div>
            <h2>{ar ? "منتجاتنا." : "Our products."}</h2>
          </div>

          <p>
            {ar
              ? "هذه صور الفحم والكراتين الحقيقية التي أرسلتها. يمكنك إضافة صور منتجات أخرى في الأماكن المخصصة بصفحة المنتجات."
              : "These are the real charcoal and carton photos you supplied. More product images can be added in the marked slots on the Products page."}
          </p>
        </div>

        <div className="gallery-grid">
          {realImages.map((x, i) => (
            <article className="gallery-card" key={x[0]}>
              <div className="gallery-photo">
                <span>0{i + 1}</span>
                <MediaImage src={x[2]} alt={x[0]} />
              </div>

              <div>
                <h3>{x[0]}</h3>
                <p>{x[1]}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section gallery-section factory-gallery">
        <div className="section-heading">
          <div>
            <div className="section-kicker">
              {ar ? "المصنع وتجهيز التصدير" : "FACTORY & EXPORT PREPARATION"}
            </div>
            <h2>
              {ar ? "الإنتاج عن قرب." : "Production in focus."}
            </h2>
          </div>

          <p>
            {ar
              ? "كل إطار مخصص لإضافة صور مصنعك والمواد الخام والضغط والتعبئة."
              : "Each marked frame is a dedicated place for your own factory, raw-material, pressing and packing photographs."}
          </p>
        </div>

        <div className="gallery-grid">
          {factorySlots.map((x, i) => (
            <article
              className="gallery-card gallery-placeholder"
              key={x[0]}
            >
              <div className="gallery-photo">
                <span>0{i + 1}</span>
                <MediaImage
                  compact
                  title="Add your photo"
                  path={x[2]}
                  src={x[2]}
                  alt={x[0]}
                />
              </div>

              <div>
                <h3>{x[0]}</h3>
                <p>{x[1]}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section video-section">
        <div className="section-heading">
          <div>
            <div className="section-kicker">
              {ar ? "فيديو الإنتاج" : "PRODUCTION VIDEO"}
            </div>

            <h2>
              {ar ? (
                <>
                  حركة المصنع.
                  <br />
                  جاهزون للشحن.
                </>
              ) : (
                <>
                  Factory in motion.
                  <br />
                  Ready for shipment.
                </>
              )}
            </h2>
          </div>
        </div>

        <VideoSlot path="/videos/production.mp4" />
      </section>
    </PageShell>
  );
}
