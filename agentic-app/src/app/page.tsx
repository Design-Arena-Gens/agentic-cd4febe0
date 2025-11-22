import Link from "next/link";
import { reportSections } from "@/lib/reportSections";
import { SectionRenderer } from "@/components/Section";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-12 px-6 py-12">
      <header className="rounded-3xl bg-white p-10 shadow-lg shadow-primary-100/60 ring-1 ring-primary-100">
        <p className="text-sm font-semibold uppercase text-primary-500">
          دراسة بحثية بمنهجية علمية
        </p>
        <h1 className="mt-4 text-4xl font-bold text-slate-900">
          دور البعثات الدبلوماسية والقنصلية في أعمال الحماية الدبلوماسية
        </h1>
        <p className="mt-6 text-lg leading-8 text-slate-700">
          إعداد: وحدة الدراسات القانونية والسياسات الخارجية — التاريخ: {" "}
          {new Intl.DateTimeFormat("ar-EG", { dateStyle: "long" }).format(new Date())}
        </p>
        <div className="mt-8 rounded-2xl bg-primary-50 p-6 text-slate-800">
          <p>
            يتبع هذا البحث الخطوات الكلاسيكية للمنهج العلمي من خلال تحديد الإشكالية، وضع
            الأهداف والفرضيات، تحليل المعطيات، واستخلاص التوصيات العملية لتعزيز منظومة
            الحماية الدبلوماسية في ضوء التطورات القانونية والسياسية المعاصرة.
          </p>
        </div>
      </header>

      <nav className="sticky top-6 z-10 rounded-3xl bg-white/90 p-6 shadow ring-1 ring-primary-100 backdrop-blur">
        <h2 className="text-xl font-semibold text-primary-700">محتويات البحث</h2>
        <ol className="mt-4 space-y-2 pr-4 text-slate-700">
          {reportSections.map((section, index) => (
            <li key={section.id} className="flex items-start gap-2">
              <span className="mt-1 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700">
                {index + 1}
              </span>
              <Link href={`#${section.id}`} className="transition hover:text-primary-600">
                {section.title}
              </Link>
            </li>
          ))}
        </ol>
      </nav>

      <section className="space-y-16 rounded-3xl bg-white p-10 shadow-xl shadow-primary-100/50 ring-1 ring-primary-100">
        {reportSections.map((section) => (
          <SectionRenderer key={section.id} section={section} />
        ))}
      </section>
    </main>
  );
}
