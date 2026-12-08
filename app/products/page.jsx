import { sitePath } from "../../components/sitePath";
import { useMemo, useState } from "react";
import { ArrowUpRight, Flame, MessageCircle } from "lucide-react";
import { PageShell } from "../../components/SiteChrome";
import { useSiteLanguage } from "../../components/LanguageProvider";
import { MediaImage } from "../../components/MediaSlot";

const PHONE = "6281227921020";
const wa = (msg) => `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
const shapeBase = "/uploads/products/";
const products = [
  {n:"01",name:"Cube",local:"Cube",size:"25 × 25 × 25 mm / custom",profile:"Square profile",use:["Shisha"],img:"/images/real-products/coconut-charcoal-cubes.jpg"},
  {n:"02",name:"Cube with Hole",local:"Cube Lubang",size:"30 × 30 / 40 × 40 / 45 × 45 mm profile",profile:"Center-hole profile",use:["Shisha","BBQ"],img:shapeBase+"cube-with-hole.jpg"},
  {n:"03",name:"Cube H Line",local:"Cube H Garis",size:"30 × 30 mm / custom",profile:"Line / H-channel surface",use:["Shisha","BBQ"],img:shapeBase+"cube-h-line.jpg"},
  {n:"04",name:"Rectangle",local:"Cube Panjang",size:"22–28 mm profile / adjustable length",profile:"Long rectangular briquette",use:["BBQ"],img:shapeBase+"rectangle.jpg"},
  {n:"05",name:"Rectangle with Hole",local:"Cube Panjang Lubang",size:"Custom profile / adjustable length",profile:"Long profile with center hole",use:["BBQ"],img:shapeBase+"rectangle-with-hole.jpg"},
  {n:"06",name:"Rectangle with Line",local:"Cube Panjang H",size:"25–30 mm profile / adjustable length",profile:"Long profile with line channel",use:["BBQ"],img:shapeBase+"rectangle-with-line.jpg"},
  {n:"07",name:"Hexagonal",local:"Hexagon Polos",size:"22–28 mm profile / adjustable length",profile:"Six-sided solid profile",use:["BBQ"],img:shapeBase+"hexagonal.jpg"},
  {n:"08",name:"Hexagonal with Hole",local:"Hexagon Lubang",size:"Custom diameter / adjustable length",profile:"Six-sided profile with center hole",use:["BBQ"],img:shapeBase+"hexagonal-with-hole.jpg"},
  {n:"09",name:"Hexagonal Flower",local:"Hexagonal Flower",size:"22 / 27 / 28 mm profile / adjustable length",profile:"Flower / multi-lobe profile",use:["Shisha","BBQ"],img:shapeBase+"hexagonal-flower.jpg"},
  {n:"10",name:"Hexagonal Flower with Hole",local:"Hexagonal Flower Lubang",size:"Custom diameter / adjustable length",profile:"Flower profile with center hole",use:["Shisha","BBQ"],img:shapeBase+"hexagonal-flower-with-hole.jpg"},
  {n:"11",name:"Half Finger",local:"Silinder 1/2 Lingkaran",size:"Dia. 17 / 22 / 26 mm / adjustable length",profile:"Half-round / D profile",use:["Shisha","BBQ"],img:shapeBase+"half-finger.jpg"},
  {n:"12",name:"Cylinder",local:"Silinder",size:"Up to Dia. 50 mm / adjustable length",profile:"Solid round profile",use:["Shisha","BBQ"],img:shapeBase+"cylinder.jpg"},
  {n:"13",name:"Cylinder with Hole",local:"Silinder Lubang",size:"Custom diameter / adjustable length",profile:"Round profile with center hole",use:["BBQ"],img:shapeBase+"cylinder-with-hole.jpg"}
];
const packaging = [
  ["Al Mohajir master carton", "Natural coconut charcoal carton — 1 kg × 10 pcs (as shown on the supplied package).", "/images/real-products/al-mohajir-master-carton.jpg"],
  ["1 kg retail carton", "Al Mohajir 1 kg retail box, 64 pcs as printed on the supplied package.", "/images/real-products/al-mohajir-1kg-carton.jpg"],
  ["500 g retail carton", "Al Mohajir 500 g retail box, 36 pcs as printed on the supplied package.", "/images/real-products/al-mohajir-500g-carton.jpg"],
  ["Custom packaging artwork", "Add your own carton artwork, private-label design and packing configuration.", null]
];

function ProductCard({p}) {
  const {lang}=useSiteLanguage(); const ar=lang==="ar";
  return <article className="catalog-card">
    <div className="catalog-image"><span className="catalog-number">{p.n}</span><span className="ember-layer"/><MediaImage src={p.img} alt={`${p.name} coconut charcoal briquette`} title="Add product photo" path={p.img} compact/><span className="catalog-use">{p.use.join(" + ")}</span></div>
    <div className="catalog-copy">
      <div className="catalog-badges">{p.use.map(x=><span key={x}>{x==="Shisha"?(ar?"للشيشة":"For Shisha"):(ar?"للشواء":"For BBQ")}</span>)}</div>
      <h3>{p.name}</h3><p className="local-name">{p.local}</p>
      <div className="catalog-detail"><b>{ar?"المقاس المرجعي":"Reference size"}</b><strong>{ar?"حسب الطلب":"As requested"}</strong><p>{ar?"مرجع من إنتاج سابق: ":"Reference from previous production: "}{p.size}</p></div>
      <div className="catalog-detail"><b>{ar?"الشكل":"Profile"}</b><p>{p.profile}</p></div>
      <a className="text-link" href={wa(`Hello PT MAS INVEST GROUP, please send details and quotation for ${p.name} coconut charcoal briquettes. Requested size: ${p.size}.`)} target="_blank" rel="noreferrer">{ar?"عرض التفاصيل":"View details"} <ArrowUpRight size={16}/></a>
    </div>
  </article>;
}

export default function ProductsPage() {
  const {lang}=useSiteLanguage(); const ar=lang==="ar";
  const [filter,setFilter]=useState("All");
  const shown=useMemo(()=>filter==="All"?products:products.filter(p=>p.use.includes(filter)),[filter]);
  return <PageShell>
    <section className="page-hero">
      <div className="section-kicker">OUR PRODUCT</div><h1>COCONUT CHARCOAL<br/><span>BRIQUETTES</span></h1>
      <p>Custom-shaped coconut shell charcoal briquettes for shisha and BBQ, made to meet your requested specifications.</p>
      <div className="breadcrumb"><a href={sitePath("/")}>Home</a> / Products</div>
    </section>
    <section className="section catalog-section">
      <div className="section-heading"><div><div className="section-kicker">{ar?"منتجاتنا":"OUR PRODUCTS"}</div><h2>{ar?"قوالب فحم جوز الهند":"Coconut charcoal briquettes"}</h2></div><p>{ar?"قوالب مخصصة للشيشة والشواء، ويمكن تصنيع الأشكال والمقاسات حسب طلب العميل.":"Custom briquettes for shisha and BBQ. Shapes and sizes can be made to order."}</p></div>
      <div className="catalog-tabs">{["All","Shisha","BBQ"].map(x=><button key={x} className={filter===x?"active":""} onClick={()=>setFilter(x)}>{x==="All"?(ar?"كل المنتجات":"All products"):x==="Shisha"?(ar?"قسم الشيشة":"Shisha collection"):(ar?"قسم الشواء":"BBQ collection")}</button>)}</div>
      <div className="catalog-grid">{shown.map(p=><ProductCard key={p.n} p={p}/>)}</div>
      <p className="catalog-note">{ar?"المقاسات المعروضة أمثلة من إنتاج سابق وليست مقاسات ثابتة. يمكن تصنيع جميع الأشكال حسب الطلب.":"The dimensions shown are examples from previous production, not fixed size options. All shapes can be made to requested specifications."}</p>
    </section>
    <section className="section quality-section">
      <div className="section-kicker">{ar?"المعيار العام للمنتج":"GENERAL PRODUCT STANDARD"}</div><h2>{ar?<>معيار فحم واحد.<br/>أشكال متعددة.</>:<>One charcoal standard.<br/>Multiple shapes.</>}</h2>
      <div className="quality-grid">
        <div><strong>75% min.</strong><span>{ar?"الكربون الثابت":"Fixed carbon"}</span></div><div><strong>1.8–2.3%</strong><span>{ar?"محتوى الرماد":"Ash content"}</span></div><div><strong>5% max.</strong><span>{ar?"الرطوبة":"Moisture"}</span></div><div><strong>60–120 min</strong><span>{ar?"مدة الاحتراق*":"Burning time*"}</span></div>
      </div>
      <p className="catalog-note">{ar?"*يعتمد أداء الاحتراق على الشكل والأبعاد وتدفق الهواء ومواصفات المشتري.":"*Burning performance depends on shape, dimensions, airflow and buyer specifications."}</p>
    </section>
    <section className="section custom-section">
      <div className="section-heading"><div><div className="section-kicker">{ar?"مصنوع حسب الطلب":"MADE TO ORDER"}</div><h2>{ar?<>مقاسات مخصصة،<br/>تصنع حسب الطلب.</>:<>Custom sizes,<br/>made to order.</>}</h2></div><p>{ar?"يمكن إنتاج جميع الأشكال بمقاسات مخصصة. الأبعاد أمثلة من إنتاج سابق وليست خيارات ثابتة.":"All shapes can be produced in custom dimensions. The references below are examples from previous production, not fixed size options."}</p></div>
      <div className="size-pills"><b>{ar?"مقاسات الشيشة المرجعية":"Shisha reference sizes"}</b>{["22 mm","25 mm","26 mm","27 mm","28 mm"].map(s=><span key={s}>{s}</span>)}</div>
      <div className="spec-table-wrap"><table className="spec-table"><thead><tr><th>{ar?"رقم":"No."}</th><th>{ar?"الشكل":"Shape"}</th><th>{ar?"المقاس المرجعي":"Reference size"}</th><th>{ar?"الاستخدام":"Application"}</th></tr></thead><tbody>{products.map(p=><tr key={p.n}><td>{p.n}</td><td><b>{p.name}</b><small>{p.local}</small></td><td>{ar?"حسب الطلب":"As requested"}<br/><small>{p.size}</small></td><td>{p.use.map(u=>u==="Shisha"?(ar?"الشيشة":"Shisha"):(ar?"الشواء":"BBQ")).join(" / ")}</td></tr>)}</tbody></table></div>
    </section>
    <section className="section packaging-section">
      <div className="section-heading"><div><div className="section-kicker">{ar?"التغليف":"PACKAGING"}</div><h2>{ar?<>علامة خاصة أو<br/>تعبئة عملية بالجملة.</>:<>Private label or<br/>practical bulk packing.</>}</h2></div><p>{ar?"اختر نوع التغليف المناسب للبيع والشحن ومتطلبات علامتك التجارية.":"Choose a packaging structure that suits your sales channels, shipping and brand requirements."}</p></div>
      <div className="packaging-grid">{packaging.map((x,i)=><article className="pack-card" key={x[0]}><div className="pack-image"><span>0{i+1}</span><MediaImage src={x[2] || "/uploads/products/custom-packaging.jpg"} alt={x[0]} title="Add packaging photo" path="/uploads/products/custom-packaging.jpg" compact/></div><div><h3>{ar ? (["كرتون المهاجر الرئيسي","كرتون 1 كغ","كرتون 500 غرام","تغليف مخصص"][i]) : x[0]}</h3><p>{ar ? (["كرتون فحم جوز الهند — 1 كغ × 10 قطع كما يظهر على العبوة.","عبوة المهاجر 1 كغ، 64 قطعة كما هو مطبوع على العبوة.","عبوة المهاجر 500 غرام، 36 قطعة كما هو مطبوع على العبوة.","أضف تصميم الكرتون والعلامة التجارية الخاصة وترتيب التعبئة."][i]) : x[1]}</p></div></article>)}</div>
    </section>
    <section className="quote-banner"><div><div className="section-kicker">{ar?"طلب مخصص":"CUSTOM REQUEST"}</div><h2>{ar?"هل تحتاج إلى شكل أو مقاس أو تغليف غير مدرج؟":"Need a shape, size or packing not listed?"}</h2><p>{ar?"أخبرنا بالسوق المستهدف والكمية والمواصفات، وسنتابع معك بعرض سعر.":"Tell us your target market, quantity and specifications. Our team will follow up with a quotation."}</p></div><a className="btn btn-primary" href={sitePath("/contact")}>{ar?"اطلب عرض سعر":"Request a quote"} <ArrowUpRight size={18}/></a></section>
  </PageShell>;
}
