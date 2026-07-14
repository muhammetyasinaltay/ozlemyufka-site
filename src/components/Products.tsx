import Image from "next/image";
import { PRODUCTS, waOrderLink } from "@/lib/site";

export default function Products() {
  return (
    <section id="urunler" className="py-16 md:py-24">
      <div className="wrap">
        <div className="mb-14 max-w-[640px]">
          <div className="eyebrow">Ürünlerimiz</div>
          <h2 className="text-[1.9rem] md:text-[2.4rem]">El açması hamur işlerimiz</h2>
          <p className="mt-3.5 text-[1.05rem] text-ink-soft">
            Her ürün, aynı gün sabah üretilir. Tıklayın, WhatsApp üzerinden dakikalar içinde
            sipariş verin.
          </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-7">
          {PRODUCTS.map((p) => (
            <div
              key={p.name}
              className="group flex flex-col overflow-hidden rounded-[14px] border border-line bg-paper transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_34px_rgba(42,32,24,.1)]"
            >
              <div className="h-[210px] overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.name}
                  width={800}
                  height={800}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
              </div>
              <div className="grow px-5 pb-1.5 pt-5">
                <h3 className="mb-1 text-[1.2rem]">{p.name}</h3>
                <p className="text-[.82rem] font-semibold uppercase tracking-[.05em] text-ink-soft">
                  {p.tag}
                </p>
              </div>
              <a
                href={waOrderLink(p.name)}
                target="_blank"
                rel="noopener"
                className="mx-5 mb-5 mt-4 rounded-xl border border-ink p-3 text-center text-[.72rem] font-bold uppercase tracking-[.08em] transition-colors hover:border-clay hover:bg-clay hover:text-white"
              >
                Sipariş Ver
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
