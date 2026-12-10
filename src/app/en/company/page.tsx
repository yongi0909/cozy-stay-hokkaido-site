import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";
import StaffCard from "@/components/StaffCard";
import OfficeCards from "@/components/OfficeCards";
import GroupLinks from "@/components/GroupLinks";

const companyInfo = [
  { label: "Company Name", value: "COZY STAY HOKKAIDO Co., Ltd." },
  { label: "Head Office", value: "3-15-202 Minami 9-jo Nishi 4-chome, Chuo-ku, Sapporo, Hokkaido 064-0809, Japan" },
  { label: "Branch", value: "Asahikawa Branch: 4-2 Kagura 6-jo 7-chome, Asahikawa, Hokkaido 070-8006, Japan" },
  { label: "Phone", value: "011-555-3951" },
  { label: "Established", value: "June 23, 2025" },
  { label: "Capital", value: "JPY 3,000,000" },
  { label: "Representative Director", value: "Yongi Nishihara" },
  { label: "Business Description", value: "Operation and management of accommodation properties in Hokkaido" },
  { label: "Areas", value: "Sapporo, Asahikawa" },
  { label: "Banking", value: "Hokuyo Bank, GMO Aozora Net Bank" },
  { label: "Shareholders", value: "Yongi Nishihara　100%" },
];

const staff = [
  {
    name: "Yongi Nishihara（西原龍起）",
    nameReading: "Representative Director",
    role: "CEO",
    bio: (
      <>
        <p>
          Born September 9, 1986 in Tokyo. Graduated from Sophia University, Faculty of Economics.<br />
          After graduating, joined Mitsui &amp; Co., Ltd., gaining experience in domestic and international business operations and business development.<br />
          In 2019, became independent and founded the tourism charter business &quot;Sri Lanka Taxi Service&quot; in Sri Lanka.
        </p>
        <p>
          From 2022, expanded into accommodation operations in Japan, developing and managing short-term rental facilities in Okinawa (Miyakojima) and Hokkaido.<br />
          In 2025, established COZY STAY HOKKAIDO Co., Ltd. to scale accommodation operations in Hokkaido. Currently based in Sapporo, driving the growth of accommodation facilities across the Hokkaido region.
        </p>
        <p>
          Since his student days, he has frequently visited Hokkaido through winter sports, developing a strong appreciation for its natural environment and tourism potential.<br />
          He aims to promote the appeal of Hokkaido to guests both domestically and internationally, contributing to the development of regional tourism through the accommodation business.
        </p>
      </>
    ),
    hasPhoto: true,
    photoSrc: "/images/about/yonginishihara.jpg",
    isRepresentative: true,
  },
  {
    name: "Mayumi Kishi（岸真由美）",
    nameReading: "",
    role: "Asahikawa Area Manager",
    bio: "Oversees all operations in the Asahikawa area while contributing to overall business advancement. Handles a wide range of responsibilities from on-site management to business strategy planning.",
    hasPhoto: true,
    isRepresentative: false,
  },
  {
    name: "Masanobu Tazawa（田澤政信）",
    nameReading: "",
    role: "Sapporo Area Manager",
    bio: "Oversees the coordination and scheduling of housekeeping staff across all Sapporo properties, ensuring quality standards are consistently maintained.",
    hasPhoto: false,
    isRepresentative: false,
  },
  {
    name: "Mikako Natsuhori（夏堀美香子）",
    nameReading: "",
    role: "Head of Cleaning",
    bio: "Handles guest inquiries and check-in coordination in the Sapporo area. Delivers prompt and attentive service to ensure guest peace of mind and satisfaction.",
    hasPhoto: false,
    isRepresentative: false,
  },
  {
    name: "Noa Shimozato（下里乃彩）",
    nameReading: "",
    role: "Miyakojima Area Manager",
    bio: "Leads operations in the Miyakojima area.",
    hasPhoto: false,
    isRepresentative: false,
  },
];

export default function EnCompanyPage() {
  return (
    <>
      {/* Photo Page Header */}
      <div className="relative w-full h-52 sm:h-64 lg:h-80 overflow-hidden">
        <Image
          src="/images/about/Companybulding.jpg"
          alt="Company Profile"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy-900/55" />
        <div className="absolute inset-0 flex items-center px-5 sm:px-8 lg:px-10">
          <div className="max-w-7xl w-full mx-auto">
            <p className="text-gold-400 text-xs tracking-[0.35em] uppercase font-sans mb-3">
              COMPANY PROFILE
            </p>
            <h1
              style={{ fontFamily: "var(--font-serif)" }}
              className="text-white text-3xl lg:text-4xl font-semibold tracking-wide"
            >
              Company Overview
            </h1>
            <p className="mt-4 text-white/70 text-sm leading-relaxed max-w-xl font-sans">
              COZY STAY HOKKAIDO Co., Ltd. is a hospitality management company operating accommodation properties in Hokkaido, Japan.
            </p>
            <div className="mt-5 w-12 h-px bg-gold-400" />
          </div>
        </div>
      </div>

      {/* Company Data Table */}
      <section className="bg-white py-20 px-5 sm:px-8 lg:px-10">
        <div className="max-w-5xl mx-auto">
          <SectionTitle label="BASIC INFORMATION" title="Company Information" />
          <div className="mt-10 border border-cream-200">
            {companyInfo.map((item, i) => (
              <div
                key={item.label}
                className={`flex flex-col sm:flex-row ${
                  i < companyInfo.length - 1 ? "border-b border-cream-200" : ""
                }`}
              >
                <dt className="w-full sm:w-44 flex-shrink-0 px-6 py-4 bg-cream-50 text-navy-800 text-sm font-medium tracking-wide font-sans border-b sm:border-b-0 sm:border-r border-cream-200">
                  {item.label}
                </dt>
                <dd className="flex-1 px-6 py-4 text-gray-700 text-sm leading-relaxed font-sans">
                  {item.value}
                </dd>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="bg-cream-50 py-20 px-5 sm:px-8 lg:px-10 border-t border-cream-200">
        <div className="max-w-5xl mx-auto">
          <SectionTitle label="OFFICES" title="Offices" />
          <div className="mt-10">
            <OfficeCards lang="en" />
          </div>
        </div>
      </section>

      {/* Staff / Team */}
      <section className="bg-white py-20 px-5 sm:px-8 lg:px-10">
        <div className="max-w-5xl mx-auto">
          <SectionTitle
            label="TEAM"
            title="CEO & Team"
            description="Meet the team behind COZY STAY HOKKAIDO Co., Ltd."
          />
          <div className="mt-10 flex flex-col gap-6">
            {staff.map((member) => (
              <StaffCard key={member.name} {...member} />
            ))}
          </div>
          <p className="mt-8 text-xs text-gray-400 font-sans">
            * Photos of some team members will be added in due course.
          </p>
        </div>
      </section>

      {/* グループの会社とサイト */}
      <GroupLinks lang="en" />
    </>
  );
}
