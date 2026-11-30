"use client";
import { useEffect, useRef, useState } from "react";

export type PlayerLabels = { play: string; pause: string; back15: string; fwd15: string; speed: string; remaining: string };

const SPEEDS = [0.75, 1, 1.25, 1.5];
const fmt = (s: number) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00");

export function AudioPlayer({ src, title, artist, labels }: { src: string; title: string; artist: string; labels: PlayerLabels }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);

  const skip = (d: number) => {
    const a = audio.current;
    if (a) a.currentTime = Math.min(Math.max(a.currentTime + d, 0), a.duration || 0);
  };
  const toggle = () => {
    const a = audio.current;
    if (a) (a.paused ? a.play() : a.pause())?.catch?.(() => setPlaying(false));
  };

  // Lock-screen / notification controls where the browser supports the Media Session API.
  useEffect(() => {
    if (!playing || !("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({ title, artist, album: "Visit Kotor" });
    const a = audio.current!;
    navigator.mediaSession.setActionHandler("play", () => a.play());
    navigator.mediaSession.setActionHandler("pause", () => a.pause());
    navigator.mediaSession.setActionHandler("seekbackward", () => skip(-15));
    navigator.mediaSession.setActionHandler("seekforward", () => skip(15));
  }, [playing, title, artist]);

  return (
    <div className="player">
      <audio
        ref={audio}
        src={src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
      />
      <input
        className="player-seek"
        type="range"
        min={0}
        max={duration || 0}
        step={0.1}
        value={time}
        onChange={(e) => audio.current && (audio.current.currentTime = Number(e.target.value))}
        aria-label={title}
        style={{ "--p": `${duration ? (time / duration) * 100 : 0}%` } as React.CSSProperties}
      />
      <div className="player-times">
        <span>{fmt(time)}</span>
        <span aria-label={labels.remaining}>−{fmt(duration - time)}</span>
      </div>
      <div className="player-controls">
        <button
          type="button"
          className="player-speed"
          aria-label={`${labels.speed}: ${speed}x`}
          onClick={() => {
            const next = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length];
            setSpeed(next);
            if (audio.current) audio.current.playbackRate = next;
          }}
        >
          {speed}x
        </button>
        <button type="button" className="player-skip" aria-label={labels.back15} onClick={() => skip(-15)}>
          <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><text x="12" y="15.5" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="currentColor">15</text></svg>
        </button>
        <button type="button" className="player-play" aria-label={playing ? labels.pause : labels.play} onClick={toggle}>
          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
            {playing ? <path d="M8 5v14M16 5v14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /> : <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" />}
          </svg>
        </button>
        <button type="button" className="player-skip" aria-label={labels.fwd15} onClick={() => skip(15)}>
          <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M20 12a8 8 0 1 1-3-6.2M20 4v4h-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><text x="12" y="15.5" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="currentColor">15</text></svg>
        </button>
        <span className="player-spacer" aria-hidden="true" />
      </div>
    </div>
  );
}
