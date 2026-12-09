
"use client";

import { ArrowUpRight, Newspaper } from "lucide-react";
import { PageShell } from "../../components/SiteChrome";
import { sitePath } from "../../components/sitePath";
import { useSiteLanguage } from "../../components/LanguageProvider";

export default function BlogPage() {
  const { lang } = useSiteLanguage();
  const ar = lang === "ar";

  return (
    <PageShell>
      <section className="page-hero">
        <div className="section-kicker">
          {ar ? "الأخبار والتحديثات" : "NEWS & UPDATES"}
        </div>

        <h1>
          {ar ? (
            <>
              أخبار من عالم
              <br />
              <span>فحم جوز الهند.</span>
            </>
          ) : (
            <>
              FROM OUR
              <br />
              <span>CHARCOAL WORLD.</span>
            </>
          )}
        </h1>

        <p>
          {ar
            ? "تابع أخبار الشركة ومعلومات المنتجات وآخر تحديثات التصدير من PT MAS INVEST GROUP."
            : "Follow company news, product information, and the latest export updates from PT MAS INVEST GROUP."}
        </p>

        <div className="breadcrumb">
          <a href={sitePath("/")}>
            {ar ? "الرئيسية" : "Home"}
          </a>
          {" / "}
          {ar ? "المدونة" : "Blog"}
        </div>
      </section>

      <section className="section blog-empty">
        <div className="blog-empty-icon">
          <Newspaper size={42} />
        </div>

        <div className="section-kicker">
          {ar ? "قريبًا" : "COMING SOON"}
        </div>

        <h2>
          {ar
            ? "ستُنشر أخبارنا وتحديثاتنا هنا قريبًا."
            : "Our news and updates will be published here soon."}
        </h2>

        <p>
          {ar
            ? "للحصول على معلومات المنتجات أو للاستفسار عن التصدير، يُرجى التواصل مع فريقنا مباشرة."
            : "For product information or export inquiries, please contact our team directly."}
        </p>

        <a className="text-link" href={sitePath("/contact")}>
          {ar ? "تواصل معنا" : "Contact us"}
          <ArrowUpRight size={16} />
        </a>
      </section>
    </PageShell>
  );
}
