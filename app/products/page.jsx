
"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "../../components/SiteChrome";
import { sitePath } from "../../components/sitePath";
import { useSiteLanguage } from "../../components/LanguageProvider";
import { MediaImage } from "../../components/MediaSlot";

const PHONE = "6281227921020";

const wa = (msg) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;

const shapeBase = "/uploads/products/";

const products = [
  {
    n: "01",
    name: { en: "Cube", ar: "مكعب" },
    size: {
      en: "25 × 25 × 25 mm / custom sizes",
      ar: "25 × 25 × 25 مم / مقاسات مخصصة",
    },
    profile: { en: "Square profile", ar: "شكل مربع" },
    use: ["Shisha"],
    img: "/images/real-products/coconut-charcoal-cubes.jpg",
  },
  {
    n: "02",
    name: { en: "Cube with Hole", ar: "مكعب بفُتحة" },
    size: {
      en: "30 × 30 / 40 × 40 / 45 × 45 mm profiles",
      ar: "مقاسات 30 × 30 / 40 × 40 / 45 × 45 مم",
    },
    profile: { en: "Center-hole profile", ar: "مكعب بفتحة في المنتصف" },
    use: ["Shisha", "BBQ"],
    img: shapeBase + "cube-with-hole.jpg",
  },
  {
    n: "03",
    name: { en: "Cube H Line", ar: "مكعب بخط H" },
    size: {
      en: "30 × 30 mm / custom sizes",
      ar: "30 × 30 مم / مقاسات مخصصة",
    },
    profile: { en: "H-channel surface", ar: "سطح بخط أو مجرى على شكل H" },
    use: ["Shisha", "BBQ"],
    img: shapeBase + "cube-h-line.jpg",
  },
  {
    n: "04",
    name: { en: "Rectangle", ar: "قالب مستطيل" },
    size: {
      en: "22–28 mm profile / adjustable length",
      ar: "مقطع 22–28 مم / طول قابل للتعديل",
    },
    profile: { en: "Long rectangular briquette", ar: "قالب فحم مستطيل طويل" },
    use: ["BBQ"],
    img: shapeBase + "rectangle.jpg",
  },
  {
    n: "05",
    name: { en: "Rectangle with Hole", ar: "قالب مستطيل بفتحة" },
    size: {
      en: "Custom profile / adjustable length",
      ar: "مقطع مخصص / طول قابل للتعديل",
    },
    profile: {
      en: "Long profile with center hole",
      ar: "قالب مستطيل طويل بفتحة في المنتصف",
    },
    use: ["BBQ"],
    img: shapeBase + "rectangle-with-hole.jpg",
  },
  {
    n: "06",
    name: { en: "Rectangle with Line", ar: "قالب مستطيل بخط" },
    size: {
      en: "25–30 mm profile / adjustable length",
      ar: "مقطع 25–30 مم / طول قابل للتعديل",
    },
    profile: {
      en: "Long profile with line channel",
      ar: "قالب مستطيل طويل بمجرى خطي",
    },
    use: ["BBQ"],
    img: shapeBase + "rectangle-with-line.jpg",
  },
  {
    n: "07",
    name: { en: "Hexagonal", ar: "قالب سداسي مصمت" },
    size: {
      en: "22–28 mm profile / adjustable length",
      ar: "مقطع 22–28 مم / طول قابل للتعديل",
    },
    profile: { en: "Six-sided solid profile", ar: "قالب ذو ستة أضلاع مصمت" },
    use: ["BBQ"],
    img: shapeBase + "hexagonal.jpg",
  },
  {
    n: "08",
    name: { en: "Hexagonal with Hole", ar: "قالب سداسي بفتحة" },
    size: {
      en: "Custom diameter / adjustable length",
      ar: "قطر مخصص / طول قابل للتعديل",
    },
    profile: {
      en: "Six-sided profile with center hole",
      ar: "قالب سداسي بفتحة في المنتصف",
    },
    use: ["BBQ"],
    img: shapeBase + "hexagonal-with-hole.jpg",
  },
  {
    n: "09",
    name: { en: "Hexagonal Flower", ar: "قالب سداسي زهري" },
    size: {
      en: "22 / 27 / 28 mm profile / adjustable length",
      ar: "مقاسات 22 / 27 / 28 مم / طول قابل للتعديل",
    },
    profile: {
      en: "Flower-shaped multi-lobe profile",
      ar: "شكل زهري متعدد البروزات",
    },
    use: ["Shisha", "BBQ"],
    img: shapeBase + "hexagonal-flower.jpg",
  },
  {
    n: "10",
    name: {
      en: "Hexagonal Flower with Hole",
      ar: "قالب سداسي زهري بفتحة",
    },
    size: {
      en: "Custom diameter / adjustable length",
      ar: "قطر مخصص / طول قابل للتعديل",
    },
    profile: {
      en: "Flower profile with center hole",
      ar: "شكل زهري بفتحة في المنتصف",
    },
    use: ["Shisha", "BBQ"],
    img: shapeBase + "hexagonal-flower-with-hole.jpg",
  },
  {
    n: "11",
    name: { en: "Half Finger", ar: "قالب نصف دائري" },
    size: {
      en: "Dia. 17 / 22 / 26 mm / adjustable length",
      ar: "قطر 17 / 22 / 26 مم / طول قابل للتعديل",
    },
    profile: { en: "Half-round / D profile", ar: "مقطع نصف دائري على شكل D" },
    use: ["Shisha", "BBQ"],
    img: shapeBase + "half-finger.jpg",
  },
  {
    n: "12",
    name: { en: "Cylinder", ar: "قالب أسطواني" },
    size: {
      en: "Up to Dia. 50 mm / adjustable length",
      ar: "قطر يصل إلى 50 مم / طول قابل للتعديل",
    },
    profile: { en: "Solid round profile", ar: "قالب دائري مصمت" },
    use: ["Shisha", "BBQ"],
    img: shapeBase + "cylinder.jpg",
  },
  {
    n: "13",
    name: { en: "Cylinder with Hole", ar: "قالب أسطواني بفتحة" },
    size: {
      en: "Custom diameter / adjustable length",
      ar: "قطر مخصص / طول قابل للتعديل",
    },
    profile: {
      en: "Round profile with center hole",
      ar: "قالب دائري بفتحة في المنتصف",
    },
    use: ["BBQ"],
    img: shapeBase + "cylinder-with-hole.jpg",
  },
];

const packaging = [
  {
    name: { en: "Al Mohajir Master Carton", ar: "كرتون المهاجر الرئيسي" },
    description: {
      en: "Natural coconut charcoal carton — 1 kg × 10 pcs, as shown on the supplied package.",
      ar: "كرتون فحم جوز الهند الطبيعي — 1 كغ × 10 قطع، حسب ما هو موضح على العبوة.",
    },
    img: "/images/real-products/al-mohajir-master-carton.jpg",
  },
  {
    name: { en: "1 kg Retail Carton", ar: "كرتون البيع بالتجزئة 1 كغ" },
    description: {
      en: "Al Mohajir 1 kg retail box, 64 pcs as printed on the supplied package.",
      ar: "عبوة المهاجر بوزن 1 كغ، تحتوي على 64 قطعة كما هو مطبوع على العبوة.",
    },
    img: "/images/real-products/al-mohajir-1kg-carton.jpg",
  },
  {
    name: { en: "500 g Retail Carton", ar: "كرتون البيع بالتجزئة 500 غرام" },
    description: {
      en: "Al Mohajir 500 g retail box, 36 pcs as printed on the supplied package.",
      ar: "عبوة المهاجر بوزن 500 غرام، تحتوي على 36 قطعة كما هو مطبوع على العبوة.",
    },
    img: "/images/real-products/al-mohajir-500g-carton.jpg",
  },
  {
    name: { en: "Custom Packaging", ar: "تغليف مخصص" },
    description: {
      en: "Add your own carton artwork, private-label design and packing configuration.",
      ar: "إمكانية إضافة تصميم الكرتون والعلامة التجارية الخاصة بك وتحديد طريقة التعبئة.",
    },
    img: null,
  },
];

function ProductCard({ p, ar }) {
  const name = ar ? p.name.ar : p.name.en;
  const size = ar ? p.size.ar : p.size.en;

  const message = ar
    ? `مرحباً PT MAS INVEST GROUP، أرجو إرسال التفاصيل وعرض السعر لقوالب فحم جوز الهند من نوع ${p.name.ar}. المقاس المطلوب: ${size}.`
    : `Hello PT MAS INVEST GROUP, please send details and a quotation for ${p.name.en} coconut charcoal briquettes. Requested size: ${size}.`;

  return (
    <article className="catalog-card">
      <div className="catalog-image">
        <span className="catalog-number">{p.n}</span>
        <span className="ember-layer" />

        <MediaImage
          src={p.img}
          alt={`${name} - ${ar ? "فحم جوز الهند" : "coconut charcoal briquette"}`}
          title={ar ? "أضف صورة المنتج" : "Add product photo"}
          path={p.img}
          compact
        />

        <span className="catalog-use">
          {p.use
            .map((x) =>
              x === "Shisha"
                ? ar
                  ? "الشيشة"
                  : "Shisha"
                : ar
                  ? "الشواء"
                  : "BBQ"
            )
            .join(" + ")}
        </span>
      </div>

      <div className="catalog-copy">
        <div className="catalog-badges">
          {p.use.map((x) => (
            <span key={x}>
              {x === "Shisha"
                ? ar
                  ? "للشيشة"
                  : "For Shisha"
                : ar
                  ? "للشواء"
                  : "For BBQ"}
            </span>
          ))}
        </div>

        <h3>{name}</h3>

        <div className="catalog-detail">
          <b>{ar ? "المقاس المرجعي" : "Reference size"}</b>
          <strong>{ar ? "حسب الطلب" : "As requested"}</strong>
          <p>
            {ar ? "مرجع من إنتاج سابق: " : "Reference from previous production: "}
            {size}
          </p>
        </div>

        <div className="catalog-detail">
          <b>{ar ? "الشكل" : "Profile"}</b>
          <p>{ar ? p.profile.ar : p.profile.en}</p>
        </div>

        <a
          className="text-link"
          href={wa(message)}
          target="_blank"
          rel="noreferrer"
        >
          {ar ? "طلب التفاصيل والسعر" : "Request details & quotation"}
          <ArrowUpRight size={16} />
        </a>
      </div>
    </article>
  );
}

export default function ProductsPage() {
  const { lang } = useSiteLanguage();
  const ar = lang === "ar";

  const [filter, setFilter] = useState("All");

  const shown = useMemo(
    () =>
      filter === "All"
        ? products
        : products.filter((p) => p.use.includes(filter)),
    [filter]
  );

  return (
    <PageShell>
      <section className="page-hero">
        <div className="section-kicker">
          {ar ? "منتجاتنا" : "OUR PRODUCTS"}
        </div>

        <h1>
          {ar ? (
            <>
              قوالب فحم
              <br />
              <span>قشر جوز الهند</span>
            </>
          ) : (
            <>
              COCONUT CHARCOAL
              <br />
              <span>BRIQUETTES</span>
            </>
          )}
        </h1>

        <p>
          {ar
            ? "قوالب فحم قشر جوز الهند بأشكال مخصصة للشيشة والشواء، تُصنع وفقاً للمواصفات التي يطلبها العميل."
            : "Custom-shaped coconut shell charcoal briquettes for shisha and BBQ, made to meet your requested specifications."}
        </p>

        <div className="breadcrumb">
          <a href={sitePath("/")}>{ar ? "الرئيسية" : "Home"}</a>
          {" / "}
          {ar ? "المنتجات" : "Products"}
        </div>
      </section>

      <section className="section catalog-section">
        <div className="section-heading">
          <div>
            <div className="section-kicker">
              {ar ? "منتجاتنا" : "OUR PRODUCTS"}
            </div>
            <h2>
              {ar ? "قوالب فحم قشر جوز الهند" : "Coconut charcoal briquettes"}
            </h2>
          </div>

          <p>
            {ar
              ? "قوالب مخصصة للشيشة والشواء، مع إمكانية تصنيع الأشكال والمقاسات وفقاً لطلب العميل."
              : "Custom briquettes for shisha and BBQ. Shapes and sizes can be made to order."}
          </p>
        </div>

        <div className="catalog-tabs">
          {["All", "Shisha", "BBQ"].map((x) => (
            <button
              key={x}
              className={filter === x ? "active" : ""}
              onClick={() => setFilter(x)}
            >
              {x === "All"
                ? ar
                  ? "كل المنتجات"
                  : "All products"
                : x === "Shisha"
                  ? ar
                    ? "قسم الشيشة"
                    : "Shisha collection"
                  : ar
                    ? "قسم الشواء"
                    : "BBQ collection"}
            </button>
          ))}
        </div>

        <div className="catalog-grid">
          {shown.map((p) => (
            <ProductCard key={p.n} p={p} ar={ar} />
          ))}
        </div>

        <p className="catalog-note">
          {ar
            ? "المقاسات المعروضة هي أمثلة من إنتاج سابق وليست مقاسات ثابتة. ويمكن تصنيع جميع الأشكال وفقاً للمقاسات المطلوبة."
            : "The dimensions shown are examples from previous production, not fixed size options. All shapes can be made to requested specifications."}
        </p>
      </section>

      <section className="section quality-section">
        <div className="section-kicker">
          {ar ? "المواصفات العامة للمنتج" : "GENERAL PRODUCT STANDARD"}
        </div>

        <h2>
          {ar ? (
            <>
              جودة واحدة.
              <br />
              أشكال متعددة.
            </>
          ) : (
            <>
              One charcoal standard.
              <br />
              Multiple shapes.
            </>
          )}
        </h2>

        <div className="quality-grid">
          <div>
            <strong>75% min.</strong>
            <span>{ar ? "الكربون الثابت" : "Fixed carbon"}</span>
          </div>

          <div>
            <strong>1.8–2.3%</strong>
            <span>{ar ? "محتوى الرماد" : "Ash content"}</span>
          </div>

          <div>
            <strong>5% max.</strong>
            <span>{ar ? "نسبة الرطوبة" : "Moisture"}</span>
          </div>

          <div>
            <strong>60–120 min</strong>
            <span>{ar ? "مدة الاحتراق*" : "Burning time*"}</span>
          </div>
        </div>

        <p className="catalog-note">
          {ar
            ? "*يعتمد أداء الاحتراق على شكل القالب وأبعاده وتدفق الهواء ومواصفات المشتري."
            : "*Burning performance depends on shape, dimensions, airflow and buyer specifications."}
        </p>
      </section>

      <section className="section custom-section">
        <div className="section-heading">
          <div>
            <div className="section-kicker">
              {ar ? "تصنيع حسب الطلب" : "MADE TO ORDER"}
            </div>

            <h2>
              {ar ? (
                <>
                  مقاسات مخصصة،
                  <br />
                  تُنتج حسب الطلب.
                </>
              ) : (
                <>
                  Custom sizes,
                  <br />
                  made to order.
                </>
              )}
            </h2>
          </div>

          <p>
            {ar
              ? "يمكن إنتاج جميع الأشكال بمقاسات مخصصة. الأبعاد المذكورة أمثلة من إنتاج سابق وليست خيارات ثابتة."
              : "All shapes can be produced in custom dimensions. The references below are examples from previous production, not fixed size options."}
          </p>
        </div>

        <div className="size-pills">
          <b>{ar ? "مقاسات الشيشة المرجعية" : "Shisha reference sizes"}</b>
          {["22 mm", "25 mm", "26 mm", "27 mm", "28 mm"].map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>

        <div className="spec-table-wrap">
          <table className="spec-table">
            <thead>
              <tr>
                <th>{ar ? "الرقم" : "No."}</th>
                <th>{ar ? "الشكل" : "Shape"}</th>
                <th>{ar ? "المقاس المرجعي" : "Reference size"}</th>
                <th>{ar ? "الاستخدام" : "Application"}</th>
              </tr>
            </thead>

            <tbody>
              {products.map((p) => (
                <tr key={p.n}>
                  <td>{p.n}</td>
                  <td>
                    <b>{ar ? p.name.ar : p.name.en}</b>
                  </td>
                  <td>
                    {ar ? "حسب الطلب" : "As requested"}
                    <br />
                    <small>{ar ? p.size.ar : p.size.en}</small>
                  </td>
                  <td>
                    {p.use
                      .map((u) =>
                        u === "Shisha"
                          ? ar
                            ? "الشيشة"
                            : "Shisha"
                          : ar
                            ? "الشواء"
                            : "BBQ"
                      )
                      .join(" / ")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section packaging-section">
        <div className="section-heading">
          <div>
            <div className="section-kicker">
              {ar ? "التغليف والتعبئة" : "PACKAGING"}
            </div>

            <h2>
              {ar ? (
                <>
                  تغليف بعلامتك التجارية،
                  <br />
                  أو تعبئة بالجملة.
                </>
              ) : (
                <>
                  Private label or
                  <br />
                  practical bulk packing.
                </>
              )}
            </h2>
          </div>

          <p>
            {ar
              ? "اختر نوع التغليف المناسب للبيع والشحن ومتطلبات علامتك التجارية."
              : "Choose a packaging structure that suits your sales channels, shipping and brand requirements."}
          </p>
        </div>

        <div className="packaging-grid">
          {packaging.map((x, i) => {
            const name = ar ? x.name.ar : x.name.en;
            const description = ar ? x.description.ar : x.description.en;
            const image = x.img || "/uploads/products/custom-packaging.jpg";

            return (
              <article className="pack-card" key={x.name.en}>
                <div className="pack-image">
                  <span>0{i + 1}</span>

                  <MediaImage
                    src={image}
                    alt={name}
                    title={ar ? "أضف صورة التغليف" : "Add packaging photo"}
                    path={image}
                    compact
                  />
                </div>

                <div>
                  <h3>{name}</h3>
                  <p>{description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="quote-banner">
        <div>
          <div className="section-kicker">
            {ar ? "طلب خاص" : "CUSTOM REQUEST"}
          </div>

          <h2>
            {ar
              ? "هل تحتاج إلى شكل أو مقاس أو تغليف غير مدرج؟"
              : "Need a shape, size or packing not listed?"}
          </h2>

          <p>
            {ar
              ? "أخبرنا بالسوق المستهدف والكمية والمواصفات المطلوبة، وسيتابع فريقنا معك لتقديم عرض سعر."
              : "Tell us your target market, quantity and specifications. Our team will follow up with a quotation."}
          </p>
        </div>

        <a className="btn btn-primary" href={sitePath("/contact")}>
          {ar ? "اطلب عرض سعر" : "Request a quote"}
          <ArrowUpRight size={18} />
        </a>
      </section>
    </PageShell>
  );
}
