import { WA_LINK } from "@/lib/site";

export default function FloatingWhatsApp() {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener"
      className="fixed bottom-[26px] right-[26px] z-[900] flex items-center gap-2 rounded-full bg-[#25D366] px-[22px] py-3.5 text-[.82rem] font-bold text-white shadow-[0_12px_26px_rgba(0,0,0,.2)] transition-transform hover:-translate-y-[3px]"
    >
      💬 WhatsApp Sipariş
    </a>
  );
}
