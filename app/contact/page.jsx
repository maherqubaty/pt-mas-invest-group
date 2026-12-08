
"use client";

import { useState } from "react";
import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ArrowUpRight,
} from "lucide-react";

import { PageShell } from "../../components/SiteChrome";
import { useSiteLanguage } from "../../components/LanguageProvider";

const PHONE = "6281227921020";
const EMAIL = "info@ptmasinvestgroup.com";

const ADDRESS =
  "PT MAS INVEST GROUP, Jalan Raya Juwana Pati, RT.1/RW.1, Ds. Gadingrejo, Juwana (Depan Gapura Gempol), Kabupaten Pati, Jawa Tengah, Indonesia 59185";

const SECOND_ADDRESS =
  "PT MAS INVEST GROUP, Jl. Kudus - Cengkalsewu, Pengingwangi, Kasiyan, Kec. Sukolilo, Kabupaten Pati, Jawa Tengah 59172, Indonesia";

function MapLocation({ title, address }) {
  return (
    <div className="map-location">
      <div className="map-location-heading">
        <MapPin size={20} />
        <h3>{title}</h3>
      </div>

      <p>{address}</p>

      <div className="map-frame">
        <iframe
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${encodeURIComponent(
            address
          )}&output=embed`}
        />
      </div>

      <a
        className="map-directions"
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          address
        )}`}
        target="_blank"
        rel="noreferrer"
      >
        <MapPin size={16} />
        View on Google Maps
        <ArrowUpRight size={16} />
      </a>
    </div>
  );
}

export default function ContactPage() {
  const { lang } = useSiteLanguage();
  const ar = lang === "ar";

  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    product: "Shisha briquettes",
    size: "",
    packing: "",
    quantity: "",
    message: "",
  });

  const update = (e) => {
    setForm((v) => ({
      ...v,
      [e.target.name]: e.target.value,
    }));
  };

  const submit = (e) => {
    e.preventDefault();

    const body = `Product inquiry for PT MAS INVEST GROUP
Name: ${form.name}
Company: ${form.company}
Email: ${form.email}
Phone / WhatsApp: ${form.phone}
Product: ${form.product}
Requested size: ${form.size}
Packaging: ${form.packing}
Quantity: ${form.quantity}
Message: ${form.message}`;

    window.location.href = `https://wa.me/${PHONE}?text=${encodeURIComponent(
      body
    )}`;
  };

  return (
    <PageShell>
      <section className="page-hero">
        <div className="section-kicker">
          {ar ? "تواصل مع PT MAS INVEST GROUP" : "CONTACT PT MAS INVEST GROUP"}
        </div>

        <h1>
          {ar ? (
            <>
              لنتحدث
              <br />
              <span>عن طلبك.</span>
            </>
          ) : (
            <>
              LET’S TALK
              <br />
              <span>ABOUT YOUR ORDER.</span>
            </>
          )}
        </h1>

        <p>
          {ar
            ? "لاستفسارات المنتجات والأسعار والعينات ووثائق التصدير، تواصل مع فريقنا مباشرة."
            : "For product inquiries, prices, samples and export documents — contact our team directly."}
        </p>

        <div className="breadcrumb">
          <a href="/">{ar ? "الرئيسية" : "Home"}</a> /{" "}
          {ar ? "اتصل بنا" : "Contact us"}
        </div>
      </section>

      <section className="section contact-page-grid">
        <div className="contact-info-panel">
          <div className="section-kicker">
            {ar ? "بيانات التواصل" : "CONTACT DETAILS"}
          </div>

          <h2>PT MAS INVEST GROUP</h2>

          <div className="contact-detail-row">
            <MapPin />

            <span>
              <b>{ar ? "العنوان الأول" : "Primary Address"}</b>
              <small>{ADDRESS}</small>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  ADDRESS
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                {ar ? "عرض الموقع على الخريطة" : "View on Google Maps"}
              </a>
            </span>
          </div>

          <div className="contact-detail-row">
            <MapPin />

            <span>
              <b>{ar ? "العنوان الثاني" : "Secondary Address"}</b>
              <small>{SECOND_ADDRESS}</small>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  SECOND_ADDRESS
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                {ar ? "عرض الموقع على الخريطة" : "View on Google Maps"}
              </a>
            </span>
          </div>

          <div className="contact-detail-row">
            <Phone />

            <span>
              <b>{ar ? "الهاتف / واتساب" : "Phone / WhatsApp"}</b>
              <a
                href={`https://wa.me/${PHONE}`}
                target="_blank"
                rel="noreferrer"
              >
                +62 812-2792-1020
              </a>
            </span>
          </div>

          <div className="contact-detail-row">
            <Mail />

            <span>
              <b>{ar ? "البريد الإلكتروني" : "Email"}</b>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </span>
          </div>

          <a
            className="btn btn-primary"
            href={`https://wa.me/${PHONE}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} />
            {ar ? "تحدث معنا" : "Chat with us"}
          </a>
        </div>

        <form className="inquiry-form" onSubmit={submit}>
          <div className="section-kicker">
            {ar ? "أرسل استفسارًا" : "SEND AN INQUIRY"}
          </div>

          <h2>
            {ar ? "أخبرنا بما تحتاج إليه." : "Tell us what you need."}
          </h2>

          <p>
            {ar
              ? "أخبرنا بالشكل والمقاس والتغليف والكمية المطلوبة. سيفتح النموذج واتساب برسالتك جاهزة."
              : "Share the shape, size, packaging and quantity you require. The form opens WhatsApp with your inquiry prepared."}
          </p>

          <div className="form-grid">
            <label>
              {ar ? "الاسم الكامل" : "Full name"}
              <input
                name="name"
                value={form.name}
                onChange={update}
                required
                placeholder="Your name"
              />
            </label>

            <label>
              {ar ? "الشركة" : "Company"}
              <input
                name="company"
                value={form.company}
                onChange={update}
                placeholder="Company name"
              />
            </label>

            <label>
              {ar ? "البريد الإلكتروني" : "Email"}
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={update}
                placeholder="you@company.com"
              />
            </label>

            <label>
              {ar ? "الهاتف / واتساب" : "Phone / WhatsApp"}
              <input
                name="phone"
                value={form.phone}
                onChange={update}
                placeholder="+ country code"
              />
            </label>

            <label>
              {ar ? "المنتج المطلوب" : "Product"}
              <select
                name="product"
                value={form.product}
                onChange={update}
              >
                <option value="Shisha briquettes">
                  {ar ? "قوالب فحم الشيشة" : "Shisha briquettes"}
                </option>

                <option value="BBQ briquettes">
                  {ar ? "قوالب فحم الشواء" : "BBQ briquettes"}
                </option>

                <option value="Both / Not decided">
                  {ar ? "كلاهما / لم أحدد" : "Both / Not decided"}
                </option>
              </select>
            </label>

            <label>
              {ar ? "المقاس المطلوب" : "Requested size"}
              <input
                name="size"
                value={form.size}
                onChange={update}
                placeholder="e.g. 25 × 25 × 25 mm"
              />
            </label>

            <label>
              {ar ? "التغليف" : "Packaging"}
              <input
                name="packing"
                value={form.packing}
                onChange={update}
                placeholder="1 kg inner box / 10 kg master carton"
              />
            </label>

            <label>
              {ar ? "الكمية" : "Quantity"}
              <input
                name="quantity"
                value={form.quantity}
                onChange={update}
                placeholder="e.g. 1 × 20ft container"
              />
            </label>

            <label className="full-field">
              {ar ? "الرسالة" : "Message"}
              <textarea
                name="message"
                value={form.message}
                onChange={update}
                rows="5"
                placeholder="Tell us your target market and requirements"
              />
            </label>
          </div>

          <button className="btn btn-primary form-submit" type="submit">
            {ar ? "إرسال الاستفسار عبر واتساب" : "Send inquiry via WhatsApp"}
            <ArrowUpRight size={18} />
          </button>
        </form>
      </section>

      <section className="map-section">
        <div className="map-heading">
          <div className="section-kicker">
            {ar ? "مواقعنا" : "OUR LOCATIONS"}
          </div>

          <h2>
            {ar ? "موقعا الشركة." : "Our company locations."}
          </h2>
        </div>

        <div className="map-locations">
          <MapLocation
            title={ar ? "العنوان الأول" : "Primary Address"}
            address={ADDRESS}
          />

          <MapLocation
            title={ar ? "العنوان الثاني" : "Secondary Address"}
            address={SECOND_ADDRESS}
          />
        </div>
      </section>
    </PageShell>
  );
}
