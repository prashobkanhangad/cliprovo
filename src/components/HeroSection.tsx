import Image from "next/image";
import Link from "next/link";
import { Film, Music2, Play, AudioLines } from "lucide-react";
import { Enquire } from "./Sections";
import { ReelControl } from "./Showcase";

export function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-art">
        <Image
          src="/media/orbit.webp"
          fill
          preload
          quality={90}
          sizes="(max-width: 700px) 125vw, 87vw"
          alt="Astronaut looking across a mountain sunset in the Orbit title study"
        />
      </div>
      <div className="wrap relative">
        <div className="hero-copy">
          <div className="eyebrow">
            <AudioLines size={22} />
            Global Video Editing Agency
          </div>
          <h1>
            Your Vision.
            <br />
            Our Editing.
            <br />
            <span>Exceptional Videos.</span>
          </h1>
          <p>
            Professional video editing services for creators, brands and
            businesses worldwide. Turn your raw footage into engaging,
            high-quality content.
          </p>
          <div className="actions">
            <Enquire>Get Your Video Edited</Enquire>
            <Link className="btn outline-btn" href="#portfolio">
              <Play />
              Explore Our Work
            </Link>
          </div>
        </div>
        <ReelControl>
          <span className="ruler" aria-hidden="true">
            {Array.from({ length: 9 }, (_, i) => (
              <span key={i}>00:{String(i * 3).padStart(2, "0")}</span>
            ))}
          </span>
          <span className="track">
            <Film />
            <span className="filmstrip" />
          </span>
          <span className="track">
            <Music2 />
            <span className="waveform" />
          </span>
          <span className="playhead" />
        </ReelControl>
      </div>
    </section>
  );
}
