"use client";
import { ArrowUpRight, Newspaper } from "lucide-react";
import { PageShell } from "../../components/SiteChrome";
import { useSiteLanguage } from "../../components/LanguageProvider";
export default function BlogPage(){const {lang}=useSiteLanguage();const ar=lang==="ar";return <PageShell>
 <section className="page-hero"><div className="section-kicker">{ar ? "الأخبار والتحديثات" : "NEWS & UPDATES"}</div><h1>{ar ? <>من عالم<br/><span>الفحم لدينا.</span></> : <>FROM OUR<br/><span>CHARCOAL WORLD.</span></>}</h1><p>{ar ? "أخبار الشركة ومعلومات المنتجات وتحديثات التصدير من PT MAS INVEST GROUP." : "Company news, product information and export updates from PT MAS INVEST GROUP."}</p><div className="breadcrumb"><a href="/">{ar ? "الرئيسية" : "Home"}</a> / {ar ? "المدونة" : "Blog"}</div></section>
 <section className="section blog-empty"><div className="blog-empty-icon"><Newspaper size={42}/></div><div className="section-kicker">{ar ? "قريبًا" : "COMING SOON"}</div><h2>{ar ? "ستنشر الأخبار والتحديثات هنا." : "News and updates will be published here."}</h2><p>{ar ? "للحصول على أحدث معلومات المنتجات واستفسارات التصدير، تواصل مع فريقنا مباشرة." : "For the latest product information and export inquiries, contact our team directly."}</p><a className="text-link" href="/contact">{ar ? "تواصل معنا" : "Contact us"} <ArrowUpRight size={16}/></a></section>
 </PageShell>}
