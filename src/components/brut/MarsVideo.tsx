'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import s from './MarsVideo.module.css';

type Props = {
  file: string;
  poster: string;
  title: string;
  caption: string;
  label: string;
  playLabel: string;
  fullscreenLabel: string;
  errorLabel: string;
  priority?: boolean;
  className?: string;
  id?: string;
};

const root = '/cases/mars-last-stand/video/';

export default function MarsVideo({ file, poster, title, caption, label, playLabel, fullscreenLabel, errorLabel, priority = false, className = '', id }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activated, setActivated] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.2) video.pause();
    }, { threshold: [0, 0.2] });
    observer.observe(video);
    const pauseWhenHidden = () => { if (document.hidden) video.pause(); };
    document.addEventListener('visibilitychange', pauseWhenHidden);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', pauseWhenHidden); };
  }, []);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    document.querySelectorAll<HTMLVideoElement>('video[data-mars-video]').forEach((other) => {
      if (other !== video) other.pause();
    });
    if (!video.src) {
      video.src = `${root}${file}`;
      video.load();
    }
    setActivated(true);
    setFailed(false);
    void video.play().catch(() => setFailed(true));
  };

  const fullscreen = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.requestFullscreen) void video.requestFullscreen();
    else if ('webkitEnterFullscreen' in video) (video as HTMLVideoElement & { webkitEnterFullscreen: () => void }).webkitEnterFullscreen();
  };

  return <figure id={id} className={`${s.figure} ${className}`}>
    <div className={s.stage}>
      <video
        ref={videoRef}
        data-mars-video
        className={`${s.video} ${!activated ? s.videoInactive : ''}`}
        poster={`${root}${poster}`}
        preload="none"
        playsInline
        muted
        controls={activated}
        aria-hidden={!activated}
        onPlay={() => document.querySelectorAll<HTMLVideoElement>('video[data-mars-video]').forEach((other) => { if (other !== videoRef.current) other.pause(); })}
        onError={() => setFailed(true)}
        aria-label={`${title}. ${caption}`}
      />
      {!activated && <div className={s.cover}>
        <Image src={`${root}${poster}`} alt="" fill sizes="(max-width: 800px) 100vw, (max-width: 1440px) 85vw, 1400px" priority={priority} className={s.poster} />
        <span className={s.coverShade} aria-hidden="true" />
        <span className={s.coverLabel}>{label}</span>
        <button type="button" className={s.play} onClick={play} aria-label={`${playLabel}: ${title}`}>
          <span className={s.playIcon} aria-hidden="true">▶</span><span>{playLabel}</span>
        </button>
        <strong className={s.coverTitle}>{title}</strong>
      </div>}
      {activated && <button type="button" className={s.fullscreen} onClick={fullscreen} aria-label={`${fullscreenLabel}: ${title}`}>⛶ <span>{fullscreenLabel}</span></button>}
      {failed && <div className={s.error} role="alert">{errorLabel} <button type="button" onClick={play}>{playLabel}</button></div>}
    </div>
    <figcaption><span className={s.captionMark}>↳</span>{caption}</figcaption>
  </figure>;
}
