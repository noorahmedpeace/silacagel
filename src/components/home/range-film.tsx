"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { SplitWords } from "./split-words";
import styles from "./home.module.css";

/**
 * The silent 29 s product film. It plays only while on screen, never by itself
 * under reduced motion or Save-Data, and always has a pause button because the
 * loop runs longer than five seconds (WCAG 2.2.2).
 */
export function RangeFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);
  // A video poster cannot lazy-load, so it is set when the film gets close.
  const [near, setNear] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "1200px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !pausedByUser.current) video.play().catch(() => {});
        else if (!entry.isIntersecting) video.pause();
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    pausedByUser.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className={`${styles.film} ${styles.photoReveal}`} data-reveal>
      <Image
        className={styles.filmBackdrop}
        src="/hero-macro-kraft.webp"
        alt="Silica gel beads spilling from a desiccant sachet"
        width={1536}
        height={1024}
        sizes="(max-width: 1440px) 100vw, 1440px"
      />
      <div>
        <h2 data-reveal>
          <SplitWords text="The whole range in 29 seconds." />
        </h2>
        <p>Sachets, strips and loose beads, with SDS, COA and export documents in every shipment.</p>
        <button type="button" className={styles.filmPlay} onClick={toggle}>
          {playing ? <Pause size={16} strokeWidth={2.4} aria-hidden="true" /> : <Play size={16} strokeWidth={2.4} aria-hidden="true" />}
          {playing ? "Pause film" : "Play film"}
        </button>
        <Link className={styles.filmMore} href="/videos">
          More product videos
        </Link>
      </div>
      <figure>
        <video
          ref={videoRef}
          src="/film/drygelworld-range-loop-v3.mp4"
          poster={near ? "/film/drygelworld-range-loop-v3.webp" : undefined}
          width={1280}
          height={720}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          disableRemotePlayback
          aria-label="Product film: silica gel sachets 0.5g to 20g, kraft paper sachets 1g to 20g, container strips 1 to 5 kg, loose beads 1 to 25 kg, and the SDS, COA and export documents that ship with every order."
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      </figure>
    </div>
  );
}
