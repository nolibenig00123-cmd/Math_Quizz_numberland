import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";
import musicSrc from "@assets/Inspiring_Fantasy_Background_Music_For_VideosEnchanting_MusicM_1777198563279.mp3";

const STORAGE_KEY = "numberland_music_muted";
const VOLUME = 0.35;

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [muted, setMuted] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  });
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const audio = new Audio(musicSrc);
    audio.loop = true;
    audio.volume = VOLUME;
    audio.preload = "auto";
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, muted ? "1" : "0");
    }
    const audio = audioRef.current;
    if (!audio) return;
    if (muted) {
      audio.pause();
    } else if (started) {
      audio.play().catch(() => {});
    }
  }, [muted, started]);

  useEffect(() => {
    if (started) return;

    const tryStart = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (!muted) {
        audio
          .play()
          .then(() => setStarted(true))
          .catch(() => {});
      } else {
        setStarted(true);
      }
    };

    tryStart();

    const onInteract = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (!muted) {
        audio
          .play()
          .then(() => setStarted(true))
          .catch(() => {});
      } else {
        setStarted(true);
      }
    };

    window.addEventListener("pointerdown", onInteract, { once: true });
    window.addEventListener("keydown", onInteract, { once: true });
    window.addEventListener("touchstart", onInteract, { once: true });

    return () => {
      window.removeEventListener("pointerdown", onInteract);
      window.removeEventListener("keydown", onInteract);
      window.removeEventListener("touchstart", onInteract);
    };
  }, [started, muted]);

  return (
    <button
      type="button"
      aria-label={muted ? "Unmute background music" : "Mute background music"}
      title={muted ? "Play music" : "Mute music"}
      onClick={() => setMuted((m) => !m)}
      className={cn(
        "fixed bottom-5 right-5 z-50 flex items-center justify-center",
        "w-12 h-12 rounded-full border-2 border-secondary/60 shadow-lg",
        "bg-primary text-primary-foreground hover:scale-110 active:scale-95",
        "transition-transform duration-200 backdrop-blur",
        !muted && started && "ring-2 ring-secondary/50 ring-offset-2 ring-offset-background"
      )}
    >
      {muted ? (
        <VolumeX className="w-5 h-5" />
      ) : (
        <Volume2 className={cn("w-5 h-5", started && "animate-pulse")} />
      )}
    </button>
  );
}
