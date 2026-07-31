"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export default function ProductImageGallery({
  images,
  alt,
  badge,
}: {
  images: string[];
  alt: string;
  badge?: React.ReactNode;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [lensVisible, setLensVisible] = useState(false);
  const [lensPos, setLensPos] = useState({ x: 0, y: 0 });
  const mainRef = useRef<HTMLDivElement>(null);

  const activeImage = images[activeIndex] ?? images[0];

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!mainRef.current) return;
    const rect = mainRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const y = Math.max(0, Math.min(e.clientY - rect.top, rect.height));
    setLensPos({ x, y });
  }, []);

  const openZoom = () => {
    setZoomLevel(1);
    setZoomOpen(true);
  };

  const closeZoom = () => setZoomOpen(false);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeZoom();
      if (e.key === "ArrowLeft" && images.length > 1) {
        setActiveIndex((i) => (i - 1 + images.length) % images.length);
        setZoomLevel(1);
      }
      if (e.key === "ArrowRight" && images.length > 1) {
        setActiveIndex((i) => (i + 1) % images.length);
        setZoomLevel(1);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [zoomOpen, images.length]);

  if (!activeImage) return null;

  const lensSize = 120;
  const zoomFactor = 2.2;
  const lensBackgroundX = lensPos.x * zoomFactor - lensSize / 2;
  const lensBackgroundY = lensPos.y * zoomFactor - lensSize / 2;

  return (
    <>
      <div className="flex gap-3 sm:gap-4">
        {images.length > 1 && (
          <div className="hidden sm:flex flex-col gap-2 w-16 shrink-0 max-h-[520px] overflow-y-auto">
            {images.map((src, index) => (
              <button
                key={`${src}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`relative aspect-square w-16 rounded-lg border-2 overflow-hidden bg-black/40 transition-colors ${
                  index === activeIndex
                    ? "border-[#FFD700] ring-1 ring-[#FFD700]/40"
                    : "border-white/15 hover:border-white/35"
                }`}
                aria-label={`View image ${index + 1}`}
              >
                <Image src={src} alt="" fill className="object-contain p-1" sizes="64px" />
              </button>
            ))}
          </div>
        )}

        <div className="flex-1 min-w-0">
          <div
            ref={mainRef}
            className="relative aspect-square rounded-xl overflow-hidden cursor-zoom-in group border border-white/10 bg-black/40"
            onMouseEnter={() => setLensVisible(true)}
            onMouseLeave={() => setLensVisible(false)}
            onMouseMove={handleMouseMove}
            onClick={openZoom}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openZoom();
              }
            }}
            aria-label="Open image zoom view"
          >
            <Image
              src={activeImage}
              alt={alt}
              fill
              className="object-contain p-4 sm:p-6"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {badge}
            <span className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              Click to zoom
            </span>

            {lensVisible && mainRef.current && (
              <div
                className="hidden md:block absolute pointer-events-none border-2 border-[#FFD700] rounded-full shadow-lg z-10"
                style={{
                  width: lensSize,
                  height: lensSize,
                  left: lensPos.x - lensSize / 2,
                  top: lensPos.y - lensSize / 2,
                  backgroundImage: `url(${activeImage})`,
                  backgroundSize: `${mainRef.current.offsetWidth * zoomFactor}px ${mainRef.current.offsetHeight * zoomFactor}px`,
                  backgroundPosition: `-${lensBackgroundX}px -${lensBackgroundY}px`,
                  backgroundRepeat: "no-repeat",
                }}
              />
            )}
          </div>

          {images.length > 1 && (
            <div className="flex sm:hidden gap-2 mt-3 overflow-x-auto pb-1">
              {images.map((src, index) => (
                <button
                  key={`mobile-${src}-${index}`}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`relative shrink-0 w-14 h-14 rounded-lg border-2 overflow-hidden bg-black/40 ${
                    index === activeIndex ? "border-[#FFD700]" : "border-white/15"
                  }`}
                >
                  <Image src={src} alt="" fill className="object-contain p-1" sizes="56px" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex flex-col"
          onClick={closeZoom}
          role="dialog"
          aria-modal="true"
          aria-label="Image zoom"
        >
          <div className="flex items-center justify-between px-4 py-3 text-white shrink-0">
            <span className="text-sm">
              {images.length > 1 ? `Image ${activeIndex + 1} of ${images.length}` : "Product image"}
            </span>
            <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.max(1, z - 0.5))}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-lg font-bold"
                aria-label="Zoom out"
              >
                −
              </button>
              <span className="text-sm w-12 text-center">{Math.round(zoomLevel * 100)}%</span>
              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.min(4, z + 0.5))}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-lg font-bold"
                aria-label="Zoom in"
              >
                +
              </button>
              <button
                type="button"
                onClick={closeZoom}
                className="ml-2 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20"
                aria-label="Close zoom"
              >
                ✕
              </button>
            </div>
          </div>

          <div
            className="flex-1 flex items-center justify-center overflow-auto p-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {images.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  setActiveIndex((i) => (i - 1 + images.length) % images.length);
                  setZoomLevel(1);
                }}
                className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 text-white text-xl z-10"
                aria-label="Previous image"
              >
                ‹
              </button>
            )}

            <div
              className="relative transition-transform duration-200 ease-out"
              style={{
                width: "min(90vw, 720px)",
                height: "min(70vh, 720px)",
                transform: `scale(${zoomLevel})`,
              }}
            >
              <Image
                src={activeImage}
                alt={alt}
                fill
                className="object-contain"
                sizes="90vw"
                draggable={false}
              />
            </div>

            {images.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  setActiveIndex((i) => (i + 1) % images.length);
                  setZoomLevel(1);
                }}
                className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 text-white text-xl z-10"
                aria-label="Next image"
              >
                ›
              </button>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex justify-center gap-2 px-4 py-3 overflow-x-auto shrink-0" onClick={(e) => e.stopPropagation()}>
              {images.map((src, index) => (
                <button
                  key={`zoom-thumb-${src}-${index}`}
                  type="button"
                  onClick={() => {
                    setActiveIndex(index);
                    setZoomLevel(1);
                  }}
                  className={`relative shrink-0 w-12 h-12 rounded border-2 overflow-hidden bg-black/40 ${
                    index === activeIndex ? "border-[#FFD700]" : "border-white/30"
                  }`}
                >
                  <Image src={src} alt="" fill className="object-contain p-0.5" sizes="48px" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
