"use client";
import { StoreImage } from "@/components/StoreImage";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
const scenes = [
  {
    image: "/images/workspace.webp",
    name: "The everyday workspace",
    alt: "Illustrative workspace with a silver laptop and desktop monitor",
  },
  {
    image: "/images/desktop.webp",
    name: "A dedicated desktop setup",
    alt: "Illustrative desktop computer, monitor, keyboard and mouse",
  },
  {
    image: "/images/accessories.webp",
    name: "Desk essentials",
    alt: "Illustrative headphones, a keyboard and mouse",
  },
];
export default function AboutGallery() {
  const [index, setIndex] = useState(0);
  const scene = scenes[index];
  return (
    <figure className="about-gallery">
      <div className="about-photo">
        <StoreImage
          key={scene.image}
          src={scene.image}
          width="850"
          height="570"
          alt={scene.alt}
        />
        <span>Illustrative gallery</span>
      </div>
      <figcaption>
        <span>
          <strong>{scene.name}</strong>
          <small>
            Product and workspace illustrations, not store photographs.
          </small>
        </span>
        <div>
          <button
            className="icon-btn"
            onClick={() => setIndex((index + 2) % 3)}
            aria-label="Previous workspace image"
          >
            <ChevronLeft size={17} />
          </button>
          <span>{index + 1}/3</span>
          <button
            className="icon-btn"
            onClick={() => setIndex((index + 1) % 3)}
            aria-label="Next workspace image"
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
