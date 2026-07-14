import Image from "next/image";
import { WA_LINK } from "@/lib/site";

const BADGES = ["%100 Doğal İçerik", "HACCP Standardında Üretim", "Günlük Taze İmalat"];

export default function Hero() {
  return (
    <section className="pb-20 pt-[4.5rem]">
      <div className="wrap grid items-center gap-16 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <div className="eyebrow">1990&apos;dan beri · Atakum, Samsun</div>
          <h1 className="mb-5 mt-1 text-[2.4rem] tracking-[-.01em] md:text-[3.4rem]">
            Her sabah elle açılan, <em className="font-medium italic text-clay">Atakum&apos;un</em>{" "}
            taze mirası
          </h1>
          <p className="mb-9 max-w-[480px] text-[1.1rem] text-ink-soft">
            30 yılı aşkın süredir hijyenik ve geleneksel usullerle ürettiğimiz yufka, kadayıf,
            mantı ve eriştemizi; hem ev sofralarınıza hem de şehrin önde gelen restoranlarına
            ulaştırıyoruz.
          </p>
          <div className="mb-10 flex flex-wrap gap-4">
            <a href="#urunler" className="btn btn-clay">
              Ürünleri İncele
            </a>
            <a href={WA_LINK} target="_blank" rel="noopener" className="btn btn-outline">
              WhatsApp&apos;tan Sipariş Ver
            </a>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {BADGES.map((b) => (
              <span
                key={b}
                className="flex items-center gap-2 text-[.72rem] font-semibold uppercase tracking-[.06em] text-ink-soft"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-olive" />
                {b}
              </span>
            ))}
          </div>
        </div>

        <div className="relative max-lg:order-first">
          <div className="absolute -inset-[26px] z-0 rounded-[14px] border border-wheat opacity-50" />
          <Image
            src="/assets/gemini-generated-mage-gdrwj0gdrwj0gdrw.webp"
            alt="Özlem Yufka atölyesinde taze açılmış yufkalar"
            width={1000}
            height={595}
            priority
            className="relative z-[1] h-[420px] w-full rounded-[14px] object-cover shadow-[0_30px_60px_rgba(42,32,24,.18)] md:h-[520px]"
          />
          <div className="absolute -bottom-6 -left-6 z-[2] flex h-[108px] w-[108px] -rotate-[9deg] flex-col items-center justify-center rounded-full bg-clay text-center text-white shadow-[0_14px_30px_rgba(168,70,45,.35)]">
            <strong className="font-serif text-2xl leading-none">30+</strong>
            <span className="mt-1 text-[.55rem] uppercase tracking-[.08em]">Yıllık Tecrübe</span>
          </div>
        </div>
      </div>
    </section>
  );
}
