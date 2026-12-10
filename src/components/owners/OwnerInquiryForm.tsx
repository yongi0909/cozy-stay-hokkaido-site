"use client";

import { useState } from "react";
import Link from "next/link";
import { MIYAKO_REFERRAL, OWNER_AREAS } from "@/data/owners";
import {
  AREA_LABEL,
  LICENSE_LABEL,
  SERVICE_LABEL,
  STATUS_LABEL,
  type InquiryLang,
} from "@/lib/ownerInquiry";

type FormState = "idle" | "submitting" | "success" | "error";

const copy = {
  ja: {
    required: "必須",
    optional: "任意",
    choose: "選択してください",
    name: "氏名",
    namePh: "山田 太郎",
    email: "メールアドレス",
    emailPh: "example@email.jp",
    phone: "電話番号",
    phonePh: "090-0000-0000",
    area: "エリア",
    location: "物件所在地",
    locationPh: "例：札幌市中央区南○条西○丁目",
    layout: "間取り・広さ",
    layoutPh: "例：2LDK・60㎡",
    license: "物件の種別",
    status: "現在の状況",
    service: "希望サービス",
    cleaningNote: "「清掃のみ」は、エリアで札幌を選んだ場合にお選びいただけます。",
    message: "メッセージ",
    messagePh: "ご相談内容、運営開始のご希望時期などをご記入ください。",
    privacyPre: "",
    privacyLink: "個人情報の取り扱い",
    privacyHref: "/privacy-policy",
    privacyRest:
      "について同意の上、送信します。お問い合わせいただいた個人情報は、ご連絡の目的以外には使用いたしません。",
    submit: "送信する",
    submitting: "送信中...",
    doneTitle: "送信が完了しました",
    doneBody: ["お問い合わせいただきありがとうございます。", "担当者より、料金表を添えて改めてご連絡いたします。"],
    sendError: "送信に失敗しました。",
    networkError: "通信エラーが発生しました。時間をおいて再度お試しください。",
  },
  en: {
    required: "Required",
    optional: "Optional",
    choose: "Please select",
    name: "Name",
    namePh: "Jane Smith",
    email: "Email",
    emailPh: "example@email.com",
    phone: "Phone",
    phonePh: "+1 000 000 0000",
    area: "Area",
    location: "Property location",
    locationPh: "e.g. Minami ○-jo Nishi ○-chome, Chuo-ku, Sapporo",
    layout: "Layout / floor area",
    layoutPh: "e.g. 2 bedrooms, 60 m²",
    license: "License type",
    status: "Current status",
    service: "Service you are interested in",
    cleaningNote: "Cleaning only can be selected when the area is Sapporo.",
    message: "Message",
    messagePh: "Tell us about your property and when you would like to start.",
    privacyPre: "I agree to the ",
    privacyLink: "Privacy Policy",
    privacyHref: "/en/privacy-policy",
    privacyRest: ". Your personal information is used only to respond to your inquiry.",
    submit: "Send",
    submitting: "Sending...",
    doneTitle: "Your inquiry has been sent",
    doneBody: ["Thank you for contacting us.", "We will reply by email with our price list."],
    sendError: "Failed to send.",
    networkError: "A network error occurred. Please try again later.",
  },
};

const inputClass =
  "w-full border border-cream-300 bg-cream-50 px-4 py-3 text-sm text-gray-800 font-sans focus:outline-none focus:border-navy-400 focus:bg-white transition-colors";
const labelClass = "block text-xs font-medium text-navy-800 font-sans mb-1.5 tracking-wide";

const initial = {
  name: "",
  email: "",
  phone: "",
  area: "",
  location: "",
  layout: "",
  license: "",
  status: "",
  service: "",
  message: "",
};

export default function OwnerInquiryForm({ lang }: { lang: InquiryLang }) {
  const t = copy[lang];
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState(initial);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const next = { ...prev, [name]: value };
      // 清掃のみは札幌だけ。エリアを札幌以外に変えたら選び直してもらう
      if (name === "area" && value !== "sapporo" && prev.service === "cleaning") next.service = "";
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/owner-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, lang }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMessage(json.error ?? t.sendError);
        setFormState("error");
      } else {
        setFormState("success");
      }
    } catch {
      setErrorMessage(t.networkError);
      setFormState("error");
    }
  };

  const requiredMark = <span className="text-red-400 ml-1">{t.required}</span>;
  const optionalMark = <span className="text-gray-400 ml-1 font-normal">{t.optional}</span>;

  if (formState === "success") {
    return (
      <div className="mt-10 bg-cream-50 border border-cream-200 p-10 text-center">
        <svg className="w-10 h-10 text-gold-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p style={{ fontFamily: "var(--font-serif)" }} className="text-navy-800 text-lg font-semibold mb-3">
          {t.doneTitle}
        </p>
        <p className="text-gray-500 text-sm leading-relaxed font-sans">
          {t.doneBody[0]}
          <br />
          {t.doneBody[1]}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-10 space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Name */}
        <div className="sm:col-span-2">
          <label htmlFor="owner-name" className={labelClass}>
            {t.name} {requiredMark}
          </label>
          <input
            id="owner-name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            maxLength={100}
            autoComplete="name"
            className={inputClass}
            placeholder={t.namePh}
          />
        </div>
        {/* Email */}
        <div>
          <label htmlFor="owner-email" className={labelClass}>
            {t.email} {requiredMark}
          </label>
          <input
            id="owner-email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            autoComplete="email"
            className={inputClass}
            placeholder={t.emailPh}
          />
        </div>
        {/* Phone */}
        <div>
          <label htmlFor="owner-phone" className={labelClass}>
            {t.phone} {optionalMark}
          </label>
          <input
            id="owner-phone"
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            maxLength={50}
            autoComplete="tel"
            className={inputClass}
            placeholder={t.phonePh}
          />
        </div>
        {/* Area */}
        <div>
          <label htmlFor="owner-area" className={labelClass}>
            {t.area} {requiredMark}
          </label>
          <select
            id="owner-area"
            name="area"
            value={formData.area}
            onChange={handleChange}
            required
            className={inputClass}
          >
            <option value="">{t.choose}</option>
            {OWNER_AREAS.map((area) => (
              <option key={area} value={area}>
                {AREA_LABEL[area][lang]}
              </option>
            ))}
          </select>
        </div>
        {/* Service */}
        <div>
          <label htmlFor="owner-service" className={labelClass}>
            {t.service} {requiredMark}
          </label>
          <select
            id="owner-service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
            className={inputClass}
          >
            <option value="">{t.choose}</option>
            <option value="management">{SERVICE_LABEL.management[lang]}</option>
            <option
              value="cleaning"
              disabled={formData.area !== "" && formData.area !== "sapporo"}
            >
              {SERVICE_LABEL.cleaning[lang]}
            </option>
          </select>
        </div>
        <p className="sm:col-span-2 -mt-2 text-xs text-gray-400 font-sans leading-relaxed">
          {t.cleaningNote}
        </p>
        {/* 宮古島の物件は、グループ会社の西原商事株式会社の受付へ（エリアの選択肢には入れない） */}
        <p className="sm:col-span-2 -mt-2 text-xs text-gray-500 leading-relaxed">
          {MIYAKO_REFERRAL.text[lang]}{" "}
          <a
            href={MIYAKO_REFERRAL.url[lang]}
            target="_blank"
            rel="noopener"
            className="text-navy-700 underline underline-offset-2 hover:text-navy-900"
          >
            {MIYAKO_REFERRAL.linkLabel[lang]}
            {"\u00a0"}
            <span aria-hidden="true">↗</span>
            <span className="sr-only">{lang === "ja" ? "（新しいタブで開きます）" : " (opens in a new tab)"}</span>
          </a>
        </p>
        {/* Location */}
        <div className="sm:col-span-2">
          <label htmlFor="owner-location" className={labelClass}>
            {t.location} {requiredMark}
          </label>
          <input
            id="owner-location"
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            maxLength={500}
            className={inputClass}
            placeholder={t.locationPh}
          />
        </div>
        {/* Layout */}
        <div className="sm:col-span-2">
          <label htmlFor="owner-layout" className={labelClass}>
            {t.layout} {requiredMark}
          </label>
          <input
            id="owner-layout"
            type="text"
            name="layout"
            value={formData.layout}
            onChange={handleChange}
            required
            maxLength={500}
            className={inputClass}
            placeholder={t.layoutPh}
          />
        </div>
        {/* License */}
        <div>
          <label htmlFor="owner-license" className={labelClass}>
            {t.license} {requiredMark}
          </label>
          <select
            id="owner-license"
            name="license"
            value={formData.license}
            onChange={handleChange}
            required
            className={inputClass}
          >
            <option value="">{t.choose}</option>
            {Object.entries(LICENSE_LABEL).map(([key, label]) => (
              <option key={key} value={key}>
                {label[lang]}
              </option>
            ))}
          </select>
        </div>
        {/* Status */}
        <div>
          <label htmlFor="owner-status" className={labelClass}>
            {t.status} {requiredMark}
          </label>
          <select
            id="owner-status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            required
            className={inputClass}
          >
            <option value="">{t.choose}</option>
            {Object.entries(STATUS_LABEL).map(([key, label]) => (
              <option key={key} value={key}>
                {label[lang]}
              </option>
            ))}
          </select>
        </div>
        {/* Message */}
        <div className="sm:col-span-2">
          <label htmlFor="owner-message" className={labelClass}>
            {t.message} {optionalMark}
          </label>
          <textarea
            id="owner-message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={6}
            maxLength={20000}
            className={`${inputClass} resize-none`}
            placeholder={t.messagePh}
          />
        </div>
      </div>

      {formState === "error" && (
        <p className="text-red-500 text-sm font-sans bg-red-50 border border-red-200 px-4 py-3">
          {errorMessage}
        </p>
      )}

      {/* Privacy checkbox */}
      <div className="flex items-start gap-3">
        <input type="checkbox" id="owner-privacy" required className="mt-0.5 accent-navy-800" />
        <label htmlFor="owner-privacy" className="text-xs text-gray-500 font-sans leading-relaxed">
          {t.privacyPre}
          <Link
            href={t.privacyHref}
            target="_blank"
            className="text-navy-600 underline underline-offset-2 hover:text-navy-800 transition-colors"
          >
            {t.privacyLink}
          </Link>
          {t.privacyRest}
        </label>
      </div>

      <button
        type="submit"
        disabled={formState === "submitting"}
        className="w-full sm:w-auto px-10 py-4 bg-navy-800 text-white text-sm font-medium tracking-wider hover:bg-navy-700 transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed font-sans"
      >
        {formState === "submitting" ? t.submitting : t.submit}
      </button>
    </form>
  );
}
