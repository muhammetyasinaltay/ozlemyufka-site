export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper px-6 py-14 text-center">
      <div className="mx-auto mb-6 w-full max-w-[120px]">
        <span className="mb-[5px] block h-px w-full bg-ink opacity-55" />
        <span className="mb-[5px] ml-[15%] block h-px w-[70%] bg-ink opacity-30" />
        <span className="ml-[30%] block h-px w-[40%] bg-ink opacity-15" />
      </div>
      <p className="text-[.8rem] text-ink-soft">
        © 2026 Özlem Yufka Atakum · Atakum, Samsun
        <br />
        Geleneksel Lezzet · El Açması Kalite
      </p>
    </footer>
  );
}
