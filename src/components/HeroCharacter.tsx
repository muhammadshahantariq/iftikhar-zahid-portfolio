import { useCallback, useEffect, useRef, useState } from 'react';
import { siteConfig, type HeroIntentPill } from '../config/siteConfig';
import { useClipboard } from '../hooks/useClipboard';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface HeroCharacterProps {
  onSelectIntent: (pill: HeroIntentPill) => void;
}

export function HeroCharacter({ onSelectIntent }: HeroCharacterProps) {
  const reducedMotion = useReducedMotion();
  const { copied, error: copyError, copy } = useClipboard(2200);

  const heroRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [activeLine, setActiveLine] = useState(siteConfig.hero.typewriterDefault);
  const [typedText, setTypedText] = useState(() =>
    reducedMotion ? siteConfig.hero.typewriterDefault : ''
  );
  const [showCursor, setShowCursor] = useState(!reducedMotion);
  const [pillsVisible, setPillsVisible] = useState(reducedMotion);

  // Video scrubbing state refs (avoid React re-renders on pointer frames)
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef(0);
  const seekingRef = useRef(false);
  const seekGuardTimerRef = useRef<number | null>(null);

  const flushSeek = useCallback(() => {
    const video = videoRef.current;
    if (!video || !video.duration || Number.isNaN(video.duration)) return;
    if (seekingRef.current) return;

    const clamped = Math.max(0, Math.min(video.duration, targetTimeRef.current));
    if (Math.abs(video.currentTime - clamped) < 0.01) return;

    seekingRef.current = true;
    try {
      video.currentTime = clamped;
    } catch {
      seekingRef.current = false;
      return;
    }

    if (seekGuardTimerRef.current !== null) {
      window.clearTimeout(seekGuardTimerRef.current);
    }
    seekGuardTimerRef.current = window.setTimeout(() => {
      seekingRef.current = false;
    }, 180);
  }, []);

  const scrubByDeltaPx = useCallback(
    (deltaX: number, sensitivity: number) => {
      const video = videoRef.current;
      if (!video || !video.duration || Number.isNaN(video.duration)) return;
      const width = Math.max(window.innerWidth, 320);
      const next =
        targetTimeRef.current + (deltaX / width) * sensitivity * video.duration;
      targetTimeRef.current = Math.max(0, Math.min(video.duration, next));
      flushSeek();
    },
    [flushSeek]
  );

  // Typewriter reveal (instant under prefers-reduced-motion)
  useEffect(() => {
    if (reducedMotion) {
      setTypedText(activeLine);
      setShowCursor(false);
      setPillsVisible(true);
      return;
    }

    setTypedText('');
    setShowCursor(true);
    let index = 0;
    let intervalId: number | null = null;

    const isDefault = activeLine === siteConfig.hero.typewriterDefault;
    const startDelay = isDefault ? 550 : 60;
    const charInterval = isDefault ? 34 : 20;

    const startTimeout = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        index += 1;
        setTypedText(activeLine.slice(0, index));
        if (index >= activeLine.length) {
          if (intervalId !== null) window.clearInterval(intervalId);
          setShowCursor(false);
        }
      }, charInterval);
    }, startDelay);

    const pillTimeout = window.setTimeout(() => {
      setPillsVisible(true);
    }, 380);

    return () => {
      window.clearTimeout(startTimeout);
      window.clearTimeout(pillTimeout);
      if (intervalId !== null) window.clearInterval(intervalId);
    };
  }, [activeLine, reducedMotion]);

  // Desktop mouse horizontal tracking + mobile touch horizontal swipe
  useEffect(() => {
    const video = videoRef.current;
    const heroEl = heroRef.current;
    if (!video || !heroEl || reducedMotion || videoFailed) return;

    const onSeeked = () => {
      seekingRef.current = false;
      if (seekGuardTimerRef.current !== null) {
        window.clearTimeout(seekGuardTimerRef.current);
        seekGuardTimerRef.current = null;
      }
      flushSeek();
    };

    const onMouseMove = (event: MouseEvent) => {
      if (prevXRef.current === null) {
        prevXRef.current = event.clientX;
        return;
      }
      const delta = event.clientX - prevXRef.current;
      prevXRef.current = event.clientX;
      scrubByDeltaPx(delta, siteConfig.hero.scrubSensitivity);
    };

    const onMouseLeave = () => {
      prevXRef.current = null;
    };

    let touchStartX = 0;
    let touchStartY = 0;
    let lastTouchX = 0;
    let horizontalLock: boolean | null = null;

    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) return;
      const touch = event.touches[0];
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
      lastTouchX = touch.clientX;
      horizontalLock = null;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (event.touches.length !== 1) return;
      const touch = event.touches[0];
      const totalDx = touch.clientX - touchStartX;
      const totalDy = touch.clientY - touchStartY;

      if (horizontalLock === null && (Math.abs(totalDx) > 6 || Math.abs(totalDy) > 6)) {
        horizontalLock = Math.abs(totalDx) > Math.abs(totalDy);
      }

      if (horizontalLock) {
        event.preventDefault();
        const stepDx = touch.clientX - lastTouchX;
        lastTouchX = touch.clientX;
        scrubByDeltaPx(stepDx, 1.35);
      }
    };

    const onTouchEnd = () => {
      horizontalLock = null;
    };

    video.addEventListener('seeked', onSeeked);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    heroEl.addEventListener('touchstart', onTouchStart, { passive: true });
    heroEl.addEventListener('touchmove', onTouchMove, { passive: false });
    heroEl.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      video.removeEventListener('seeked', onSeeked);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      heroEl.removeEventListener('touchstart', onTouchStart);
      heroEl.removeEventListener('touchmove', onTouchMove);
      heroEl.removeEventListener('touchend', onTouchEnd);
      if (seekGuardTimerRef.current !== null) {
        window.clearTimeout(seekGuardTimerRef.current);
      }
    };
  }, [flushSeek, reducedMotion, scrubByDeltaPx, videoFailed]);

  const handleIntentClick = (pill: HeroIntentPill) => {
    setActiveLine(pill.characterLine);
    onSelectIntent(pill);
  };

  const handleHeroKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (reducedMotion || videoFailed) return;
    if (event.key === 'ArrowRight') {
      scrubByDeltaPx(110, 1.1);
    } else if (event.key === 'ArrowLeft') {
      scrubByDeltaPx(-110, 1.1);
    }
  };

  const showVideo = !reducedMotion && !videoFailed;

  return (
    <section
      id="top"
      ref={heroRef}
      className="hero"
      aria-label="Iftikhar Zahid interactive 3D character portfolio hero"
      onKeyDown={handleHeroKeyDown}
    >
      <div className="hero-stage" aria-hidden="true">
        <img
          className="hero-media"
          src={siteConfig.hero.posterSrc}
          alt={siteConfig.hero.posterAlt}
          width={1920}
          height={1080}
          decoding="async"
          fetchPriority="high"
        />

        {showVideo ? (
          <video
            ref={videoRef}
            id="bg"
            className={`hero-media hero-video${videoReady ? ' ready' : ''}`}
            muted
            playsInline
            preload="auto"
            poster={siteConfig.hero.posterSrc}
            src={siteConfig.hero.videoSrc}
            onLoadedData={() => setVideoReady(true)}
            onCanPlay={() => setVideoReady(true)}
            onError={() => {
              setVideoFailed(true);
              setVideoReady(false);
            }}
          />
        ) : null}
      </div>

      <div className="box">
        <p className="intro">
          {siteConfig.hero.introLineOne}
          <br />
          {siteConfig.hero.introLineTwo}
        </p>

        <h1 id="tw" className="hero-tw">
          <span id="txt">{typedText}</span>
          {showCursor ? <span className="cur" id="cur" aria-hidden="true" /> : null}
        </h1>

        <div className={`pills${pillsVisible ? ' show' : ''}`} id="pills">
          {siteConfig.heroIntentPills.map((pill) => (
            <button
              key={pill.id}
              type="button"
              className="pill"
              onClick={() => handleIntentClick(pill)}
            >
              {pill.label}
            </button>
          ))}

          <button
            type="button"
            className={`pill o${copied ? ' copied' : ''}`}
            id="copy"
            onClick={() => void copy(siteConfig.contactEmail)}
            aria-label={`Copy contact email ${siteConfig.contactEmail}`}
          >
            <span>
              {copied ? (
                <>
                  Copied: <u>{siteConfig.contactEmail}</u>
                </>
              ) : copyError ? (
                <>
                  Email: <u>{siteConfig.contactEmail}</u>
                </>
              ) : (
                <>
                  Reach out: <u>{siteConfig.contactEmail}</u>
                </>
              )}
            </span>
            {copied ? (
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            )}
          </button>
        </div>

        <span className="sr-only" aria-live="polite">
          {copied
            ? `Copied ${siteConfig.contactEmail} to clipboard.`
            : copyError
              ? `Clipboard unavailable. Studio email is ${siteConfig.contactEmail}.`
              : ''}
        </span>
      </div>
    </section>
  );
}
