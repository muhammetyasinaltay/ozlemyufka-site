import { RECIPES } from "@/lib/site";
import VideoCard from "./VideoCard";

export default function Recipes() {
  return (
    <section id="tarifler" className="py-16 md:py-24">
      <div className="wrap">
        <div className="mb-14 max-w-[640px]">
          <div className="eyebrow">Mutfaktan</div>
          <h2 className="text-[1.9rem] md:text-[2.4rem]">Yufkayla pratik tarifler</h2>
          <p className="mt-3.5 text-[1.05rem] text-ink-soft">
            Ürünlerimizle evde kolayca hazırlayabileceğiniz tarifler.
          </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-7">
          {RECIPES.map((r) => (
            <VideoCard key={r.youtubeId} recipe={r} />
          ))}
        </div>
      </div>
    </section>
  );
}
