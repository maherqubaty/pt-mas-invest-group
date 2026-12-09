"use client";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "../../components/SiteChrome";
import { sitePath } from "../../components/sitePath";
import { useSiteLanguage } from "../../components/LanguageProvider";
import { MediaImage } from "../../components/MediaSlot";
export default function AboutPage(){const {lang}=useSiteLanguage();const ar=lang==="ar";return <PageShell>

<section className="page-hero">
  <div className="section-kicker">
    {ar ? "عن الشركة" : "ABOUT THE COMPANY"}
  </div>

  <h1>
    {ar ? (
      <>
        خبرتنا في
        <br />
        <span>فحم جوز الهند الطبيعي.</span>
      </>
    ) : (
      <>
        ROOTED IN
        <br />
        <span>COCONUT SHELL CHARCOAL.</span>
      </>
    )}
  </h1>

  <p>
    {ar
      ? "PT MAS INVEST GROUP شركة متخصصة في إنتاج وتوريد قوالب فحم جوز الهند الطبيعي عالي الجودة للشيشة والشواء."
      : "PT MAS INVEST GROUP specializes in producing and supplying high-quality natural coconut shell charcoal briquettes for shisha and BBQ."}
  </p>

  <div className="breadcrumb">
    <a href={sitePath("/")}>
      {ar ? "الرئيسية" : "Home"}
    </a>
    {" / "}
    {ar ? "من نحن" : "About us"}
  </div>
</section>
 <section className="section about-page-layout"><div><div className="section-kicker">PT MAS INVEST GROUP</div><h2>{ar ? "متخصصون في فحم قشور جوز الهند الطبيعي." : "Focused on natural coconut shell charcoal."}</h2></div><div><p>{ar ? "توفر PT MAS INVEST GROUP فحمًا طبيعيًا مصنوعًا من قشور جوز الهند بأشكال مختلفة لتلبية احتياجات العملاء وشركاء الأعمال." : "PT MAS INVEST GROUP supplies natural charcoal made from coconut shells in different shapes for customer and business partner requirements."}</p><p>{ar ? "نرحب باستفسارات مواصفات المنتجات والمقاسات المخصصة والتغليف والعينات وطلبات التصدير." : "We welcome inquiries about product specifications, custom dimensions, packaging, samples and export orders."}</p><a className="text-link" href={sitePath("/contact")}>{ar ? "تواصل مع فريقنا" : "Contact our team"} <ArrowUpRight size={16}/></a></div></section>
 <section className="section about-factory-media"><div className="section-heading"><div><div className="section-kicker">{ar ? "منشأتنا" : "OUR FACILITY"}</div><h2>{ar ? "داخل منشأة الإنتاج." : "Inside our production."}</h2></div><p>{ar ? "أضف صورة حقيقية لمصنع PT MAS INVEST GROUP هنا. هذا المكان مخصص لصورتك." : "Add a real PT MAS INVEST GROUP factory photograph here. This marked space is reserved for your own image."}</p></div><div className="about-factory-photo"><MediaImage src="/uploads/about/factory-main.jpg" alt="PT MAS INVEST GROUP production facility" title="Add factory photo" path="/uploads/about/factory-main.jpg" /></div></section>
 <section className="section about-values"><div className="about-value"><b>01</b><h3>{ar ? "مواد طبيعية" : "Natural material"}</h3><p>{ar ? "التركيز على منتجات فحم قشور جوز الهند." : "Coconut shell charcoal product focus."}</p></div><div className="about-value"><b>02</b><h3>{ar ? "مواصفات مخصصة" : "Custom specifications"}</h3><p>{ar ? "تحديد الأشكال والأبعاد وفق متطلبات المشتري." : "Shapes and dimensions discussed according to buyer requirements."}</p></div><div className="about-value"><b>03</b><h3>{ar ? "استفسارات التصدير" : "Export inquiries"}</h3><p>{ar ? "نستقبل الاستفسارات من الشرق الأوسط وأوروبا وآسيا والولايات المتحدة." : "Serving inquiries from the Middle East, Europe, Asia and the United States."}</p></div></section>
 </PageShell>}
