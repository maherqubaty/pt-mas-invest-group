
"use client";

import { ArrowUpRight } from "lucide-react";
import { PageShell } from "../../components/SiteChrome";
import { useSiteLanguage } from "../../components/LanguageProvider";
import { MediaImage } from "../../components/MediaSlot";

const BASE_PATH = "/pt-mas-invest-group";

function sitePath(path) {
  if (!path || !path.startsWith("/")) return path;

  if (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`)) {
    return path;
  }

  return `${BASE_PATH}${path}`;
}

export default function AboutPage() {
  const { lang } = useSiteLanguage();
  const ar = lang === "ar";

  return (
    <PageShell>
      {/* About Hero */}
      <section className="page-hero">
        <div className="section-kicker">
          {ar ? "عن الشركة" : "ABOUT THE COMPANY"}
        </div>

        <h1>
          {ar ? (
            <>
              خبرة متخصصة في
              <br />
              <span>فحم قشور جوز الهند الطبيعي.</span>
            </>
          ) : (
            <>
              SPECIALISTS IN
              <br />
              <span>NATURAL COCONUT SHELL CHARCOAL.</span>
            </>
          )}
        </h1>

        <p>
          {ar
            ? "PT MAS INVEST GROUP — شركة متخصصة في تصنيع وتوريد قوالب فحم جوز الهند الطبيعي عالي الجودة للشيشة والشواء، مع توفير أشكال ومقاسات وتعبئة حسب متطلبات العملاء."
            : "PT MAS INVEST GROUP — A manufacturer and supplier of high-quality natural coconut shell charcoal briquettes for shisha and BBQ, offering customized shapes, sizes and packaging to meet customer requirements."}
        </p>

        <div className="breadcrumb">
          <a href={sitePath("/")}>
            {ar ? "الرئيسية" : "Home"}
          </a>
          {" / "}
          {ar ? "من نحن" : "About Us"}
        </div>
      </section>

      {/* Company Introduction */}
      <section className="section about-page-layout">
        <div>
          <div className="section-kicker">PT MAS INVEST GROUP</div>

          <h2>
            {ar
              ? "متخصصون في إنتاج وتوريد فحم قشور جوز الهند الطبيعي."
              : "Specialists in natural coconut shell charcoal production and supply."}
          </h2>
        </div>

        <div>
          <p>
            {ar
              ? "تقدم PT MAS INVEST GROUP قوالب فحم جوز الهند الطبيعي بأشكال ومقاسات متنوعة، لتلبية احتياجات العملاء وشركاء الأعمال في أسواق الشيشة والشواء."
              : "PT MAS INVEST GROUP supplies natural coconut shell charcoal briquettes in a variety of shapes and sizes to meet the needs of customers and business partners in shisha and BBQ markets."}
          </p>

          <p>
            {ar
              ? "نرحب باستفساراتكم حول مواصفات المنتجات والمقاسات المخصصة والتغليف والعينات وطلبات التصدير."
              : "We welcome inquiries about product specifications, custom dimensions, packaging, samples and export orders."}
          </p>

          <a className="text-link" href={sitePath("/contact")}>
            {ar ? "تواصل مع فريقنا" : "Contact Our Team"}
            {" "}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      {/* Factory Image */}
      <section className="section about-factory-media">
        <div className="section-heading">
          <div>
            <div className="section-kicker">
              {ar ? "منشأتنا" : "OUR FACILITY"}
            </div>

            <h2>
              {ar
                ? "نظرة من داخل منشأة الإنتاج."
                : "A Look Inside Our Production Facility."}
            </h2>
          </div>

          <p>
            {ar
              ? "مساحة مخصصة لعرض صورة حقيقية من مصنع PT MAS INVEST GROUP."
              : "A dedicated space to showcase an authentic PT MAS INVEST GROUP factory photograph."}
          </p>
        </div>

        <div className="about-factory-photo">
          <MediaImage
            src="/uploads/about/factory-main.jpg"
            alt="PT MAS INVEST GROUP production facility"
            title="Add factory photo"
            path="/uploads/about/factory-main.jpg"
          />
        </div>
      </section>

      {/* Company Values */}
      <section className="section about-values">
        <div className="about-value">
          <b>01</b>

          <h3>
            {ar ? "مواد خام طبيعية" : "Natural Raw Materials"}
          </h3>

          <p>
            {ar
              ? "التركيز على منتجات فحم قشور جوز الهند الطبيعي."
              : "Focused on natural coconut shell charcoal products."}
          </p>
        </div>

        <div className="about-value">
          <b>02</b>

          <h3>
            {ar ? "مواصفات مخصصة" : "Custom Specifications"}
          </h3>

          <p>
            {ar
              ? "توفير أشكال ومقاسات وفق متطلبات المشتري."
              : "Shapes and dimensions tailored to buyer requirements."}
          </p>
        </div>

        <div className="about-value">
          <b>03</b>

          <h3>
            {ar ? "استفسارات التصدير" : "Export Inquiries"}
          </h3>

          <p>
            {ar
              ? "نستقبل استفسارات العملاء من الشرق الأوسط وأوروبا وآسيا والولايات المتحدة."
              : "We welcome inquiries from the Middle East, Europe, Asia and the United States."}
          </p>
        </div>
      </section>
    </PageShell>
  );
}
