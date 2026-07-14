import Image from "next/image";

const TAGS = ["El Açması", "Katkısız Hamur", "Günlük Taze", "Aile İşletmesi"];

export default function About() {
  return (
    <section id="hikaye" className="py-16 md:py-24">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-[70px]">
        <div className="text-center">
          <Image
            src="/assets/zlem.webp"
            alt="Özlem Yufka markası"
            width={340}
            height={340}
            className="mx-auto h-[340px] w-full max-w-[340px] rounded-full border-[6px] border-paper object-cover shadow-[0_20px_45px_rgba(42,32,24,.15)]"
          />
        </div>
        <div>
          <div className="eyebrow">Hikayemiz</div>
          <h2 className="mb-5 text-[1.9rem] md:text-[2.3rem]">Geleneğin tadı, Atakum&apos;un güveni</h2>
          <p className="mb-4 text-[1.02rem] text-ink-soft">
            Özlem Yufka olarak 30 yılı aşkın süredir Atakum&apos;un kalbinde geleneksel lezzetleri
            modern üretim standartlarıyla buluşturuyoruz. El emeği ve hijyenin buluştuğu
            imalathanemizde, her sabah günün ilk ışıklarıyla taze üretim yapıyoruz.
          </p>
          <p className="text-[1.02rem] text-ink-soft">
            Sadece bir imalathane değil, Atakum&apos;un taze mirasını yarınlara taşıyan bir lezzet
            durağıyız. Doğallıktan taviz vermeden hazırladığımız ürünlerimizi hem ev sofralarına
            hem de şehrin en seçkin restoranlarına ulaştırıyoruz.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {TAGS.map((t) => (
              <span
                key={t}
                className="rounded-full border border-line px-4 py-2 text-[.72rem] font-semibold uppercase tracking-[.05em] text-ink-soft"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
