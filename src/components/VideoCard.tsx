"use client";

import { useState } from "react";
import Image from "next/image";
import type { Recipe } from "@/lib/site";

export default function VideoCard({ recipe }: { recipe: Recipe }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="overflow-hidden rounded-[14px] border border-line bg-paper">
      <div className="relative h-0 overflow-hidden bg-black pb-[56.25%]">
        {playing ? (
          <iframe
            src={`https://www.youtube.com/embed/${recipe.youtubeId}?autoplay=1`}
            title={recipe.title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            aria-label={`${recipe.title} videosunu oynat`}
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 h-full w-full cursor-pointer"
          >
            <Image
              src={`/assets/yt-${recipe.youtubeId}.webp`}
              alt={recipe.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
            <span className="absolute inset-0 flex items-center justify-center text-5xl text-white [text-shadow:0_0_.5em_rgba(0,0,0,.8)]">
              ▶
            </span>
          </button>
        )}
      </div>
      <div className="px-5 pb-5 pt-4">
        <h3 className="mb-2.5 text-[1.05rem]">{recipe.title}</h3>
        <div className="flex justify-between text-[.8rem] font-semibold text-ink-soft">
          <span className="text-wheat">{recipe.score}</span>
          <span>{recipe.time}</span>
        </div>
      </div>
    </div>
  );
}
