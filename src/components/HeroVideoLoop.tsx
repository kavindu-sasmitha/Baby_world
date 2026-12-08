"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

interface VideoClip {
  id: number;
  src: string;
  label: string;
}

const HERO_VIDEOS: VideoClip[] = [
  {
    id: 1,
    src: "/videos/WhatsApp%20Video%202026-12-03%20at%2015.11.54.mp4",
    label: "1. බිළිඳු භාණ්ඩ එකතුව",
  },
  {
    id: 2,
    src: "/videos/WhatsApp%20Video%202026-12-03%20at%2015.25.33.mp4",
    label: "2. රෝහල් බෑග් සහ සත්කාර",
  },
];

export default function HeroVideoLoop() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const playClipAt = useCallback(
    (index: number, mutedState: boolean) => {
      const target = videoRefs.current[index];
      const otherIndex = index === 0 ? 1 : 0;
      const other = videoRefs.current[otherIndex];

      if (other) {
        other.pause();
        other.currentTime = 0;
      }

      if (!target) return;
      target.currentTime = 0;
      target.muted = mutedState;

      const playPromise = target.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            // Fallback to muted autoplay if browser policy blocks unmuted playback
            target.muted = true;
            setIsMuted(true);
            target
              .play()
              .then(() => setIsPlaying(true))
              .catch(() => setIsPlaying(false));
          });
      }
    },
    []
  );

  useEffect(() => {
    playClipAt(0, true);
  }, [playClipAt]);

  const handleEnded = useCallback(
    (endedIndex: number) => {
      const nextIndex = (endedIndex + 1) % HERO_VIDEOS.length;
      setProgress(0);
      setActiveIndex(nextIndex);
      playClipAt(nextIndex, isMuted);
    },
    [isMuted, playClipAt]
  );

  const handleSelectClip = (index: number) => {
    if (index === activeIndex) {
      const current = videoRefs.current[index];
      if (current && current.paused) {
        current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
      return;
    }
    setProgress(0);
    setActiveIndex(index);
    playClipAt(index, isMuted);
  };

  const handleTogglePlay = () => {
    const current = videoRefs.current[activeIndex];
    if (!current) return;
    if (current.paused) {
      current.muted = isMuted;
      current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      current.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    videoRefs.current.forEach((vid) => {
      if (vid) vid.muted = nextMuted;
    });
    const current = videoRefs.current[activeIndex];
    if (current && current.paused && isPlaying) {
      current.play().catch(() => {});
    }
  };

  const handleTimeUpdate = (index: number) => {
    if (index !== activeIndex) return;
    const vid = videoRefs.current[index];
    if (!vid || !vid.duration) return;
    setProgress((vid.currentTime / vid.duration) * 100);
  };

  return (
    <div className="relative mx-auto max-w-xl lg:max-w-none">
      {/* Main Video Frame */}
      <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gradient-to-br from-[#E0F2FE] to-[#FCE7F3]">
        {HERO_VIDEOS.map((clip, idx) => {
          const isActive = idx === activeIndex;
          return (
            <video
              key={clip.id}
              ref={(el) => {
                videoRefs.current[idx] = el;
              }}
              src={clip.src}
              muted={isMuted}
              playsInline
              preload="auto"
              onEnded={() => handleEnded(idx)}
              onTimeUpdate={() => handleTimeUpdate(idx)}
              aria-label={clip.label}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            />
          );
        })}

        {/* Subtle Top-Left Live Loop Badge */}
        <div className="pointer-events-none absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-xs px-3 py-1 text-[11px] sm:text-xs font-bold text-[#1E293B] shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#EC4899] animate-pulse" />
          <span>Baby World වීඩියෝ ({activeIndex + 1}/{HERO_VIDEOS.length})</span>
        </div>

        {/* Top-Right Quick Audio Pill */}
        <button
          type="button"
          onClick={handleToggleMute}
          aria-label={isMuted ? "හඬ සක්‍රීය කරන්න" : "හඬ නිහඬ කරන්න"}
          className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-white/95 hover:bg-white text-[#1E293B] px-3 py-1.5 text-[11px] sm:text-xs font-bold shadow-md hover:scale-105 transition-all cursor-pointer"
        >
          {isMuted ? (
            <>
              <VolumeX className="w-3.5 h-3.5 text-[#EC4899]" />
              <span>හඬ සක්‍රීය කරන්න</span>
            </>
          ) : (
            <>
              <Volume2 className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>හඬ සක්‍රීයයි</span>
            </>
          )}
        </button>

        {/* Bottom Progress Bar */}
        <div className="pointer-events-none absolute bottom-0 inset-x-0 z-20 h-1.5 bg-white/40">
          <div
            className="h-full bg-gradient-to-r from-[#2563EB] to-[#EC4899] transition-[width] duration-150"
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          />
        </div>
      </div>

      {/* Interactive Clip Switcher & Playback Strip */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5 bg-white/90 backdrop-blur-md border border-sky-100 rounded-2xl p-2.5 shadow-md">
        <div className="flex flex-wrap items-center gap-2">
          {HERO_VIDEOS.map((clip, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={clip.id}
                type="button"
                onClick={() => handleSelectClip(idx)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-[#2563EB] to-[#EC4899] text-white shadow-xs"
                    : "bg-[#E0F2FE]/60 text-[#1E293B] hover:bg-[#E0F2FE]"
                }`}
              >
                <span>{clip.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? "වීඩියෝව නවතන්න" : "වීඩියෝව ධාවනය කරන්න"}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#FCE7F3] hover:bg-pink-200/70 text-[#EC4899] px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer"
        >
          {isPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5" />
              <span>නවතන්න</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" />
              <span>ධාවනය</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
