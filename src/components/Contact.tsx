import { ADDRESS, EMAIL, MAPS_EMBED, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export default function Contact() {
  return (
    <section id="iletisim" className="py-16 md:py-24">
      <div className="wrap">
        <div className="mb-14 max-w-[640px]">
          <div className="eyebrow">İletişim</div>
          <h2 className="text-[1.9rem] md:text-[2.4rem]">Bize ulaşın</h2>
          <p className="mt-3.5 text-[1.05rem] text-ink-soft">
            Sipariş, kurumsal teklif veya herhangi bir soru için bize aşağıdaki kanallardan
            ulaşabilirsiniz.
          </p>
        </div>
        <div className="grid items-stretch gap-7 lg:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col gap-[18px]">
            <div className="flex-1 rounded-[14px] border border-line bg-paper p-7">
              <h4 className="mb-2.5 text-[.72rem] font-bold uppercase tracking-[.12em] text-clay">
                📍 Merkez Adres
              </h4>
              <p className="text-ink-soft">{ADDRESS}</p>
            </div>
            <div className="flex-1 rounded-[14px] border border-line bg-paper p-7">
              <h4 className="mb-2.5 text-[.72rem] font-bold uppercase tracking-[.12em] text-clay">
                📞 İletişim Hatları
              </h4>
              <p className="text-ink-soft">
                <a href={`tel:${PHONE_TEL}`} className="font-semibold text-ink">
                  {PHONE_DISPLAY}
                </a>
                <br />
                <a href={`mailto:${EMAIL}`} className="font-semibold text-ink">
                  {EMAIL}
                </a>
              </p>
            </div>
            <div className="flex-1 rounded-[14px] border border-line bg-paper p-7">
              <h4 className="mb-2.5 text-[.72rem] font-bold uppercase tracking-[.12em] text-clay">
                🕒 Çalışma Saatleri
              </h4>
              <p className="text-ink-soft">
                Pazartesi – Cumartesi: 07:00 – 18:30
                <br />
                Pazar: Kapalı
              </p>
            </div>
          </div>
          <div className="min-h-[420px] overflow-hidden rounded-[14px] border border-line">
            <iframe
              src={MAPS_EMBED}
              loading="lazy"
              allowFullScreen
              title="Özlem Yufka Atakum konumu"
              className="h-full min-h-[420px] w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
