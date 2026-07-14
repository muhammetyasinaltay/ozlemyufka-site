import { EMAIL, STATS } from "@/lib/site";

const FEATURES = [
  "İşletmelere özel toptan fiyatlandırma",
  "Atakum ve Samsun geneline günlük sevkiyat",
  "Süreklilik arz eden, standart yüksek kalite",
  "HACCP standartlarında hijyenik imalat",
];

export default function B2B() {
  return (
    <section id="kurumsal" className="py-16 md:py-24">
      <div className="wrap">
        <div className="grid items-center gap-12 rounded-[14px] border border-line bg-paper p-8 md:p-16 lg:grid-cols-[1.15fr_.85fr] lg:gap-[60px]">
          <div>
            <div className="eyebrow">Kurumsal</div>
            <h2 className="mb-5 text-[1.9rem] md:text-[2.3rem]">
              Restoranlar ve marketler için tedarik ortağınız
            </h2>
            <p className="mb-7 text-[1.02rem] text-ink-soft">
              Atakum genelinde 50&apos;den fazla restoran ve marketin taze hamur ürünleri
              tedarikçisiyiz. İşletmenize özel üretim ve teslimat avantajlarımızdan faydalanın.
            </p>
            <ul className="mb-8 flex flex-col gap-3.5">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-3 text-[.98rem] text-ink-soft">
                  <span className="mt-0.5 shrink-0 text-wheat">◈</span>
                  {f}
                </li>
              ))}
            </ul>
            <a
              href={`mailto:${EMAIL}?subject=Kurumsal Teklif Talebi`}
              className="btn btn-clay"
            >
              Kurumsal Teklif Al
            </a>
          </div>
          <div className="grid grid-cols-2 gap-[18px]">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-[14px] border border-line bg-cream px-5 py-7 text-center"
              >
                <h3 className="text-[2rem] text-clay">{s.value}</h3>
                <p className="mt-1 text-[.66rem] font-semibold uppercase tracking-[.1em] text-ink-soft">
                  {s.label === "Günlük Üretim Kapasitesi" ? "Günlük Kapasite" : s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
