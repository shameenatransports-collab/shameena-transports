import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface PictureProps {
  src: string;
  webpSrc?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fill?: boolean;
  width?: number;
  height?: number;
}

/**
 * Picture component with WebP support and fallback
 * Uses native lazy loading and modern image formats
 */
export function Picture({
  src,
  webpSrc,
  alt,
  className,
  imgClassName,
  priority = false,
  fill = false,
  width,
  height,
}: PictureProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(priority);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (priority) {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "100px" }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [priority]);

  // Generate WebP path if not provided
  const webpPath = webpSrc || src.replace(/\.(jpg|jpeg|png)$/i, ".webp");

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden",
        fill && "absolute inset-0",
        className
      )}
    >
      {/* Placeholder shimmer */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-muted animate-pulse" />
      )}

      {isInView && (
        <picture>
          {/* WebP format for modern browsers */}
          <source srcSet={webpPath} type="image/webp" />
          {/* Fallback to original format */}
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            onLoad={() => setIsLoaded(true)}
            className={cn(
              "transition-opacity duration-300",
              isLoaded ? "opacity-100" : "opacity-0",
              fill && "absolute inset-0 w-full h-full object-cover",
              imgClassName
            )}
          />
        </picture>
      )}
    </div>
  );
}

interface BackgroundPictureProps {
  src: string;
  /** Smaller versions for phones, e.g. "480.webp 480w, 800.webp 800w, 1600.webp 1600w". */
  srcSet?: string;
  alt?: string;
  className?: string;
  overlayClassName?: string;
  children?: React.ReactNode;
}

/**
 * Full-bleed background photo for a page banner. A real <img> (not a CSS background) so the browser
 * picks the right size for the screen and starts it as soon as the page's HTML is built.
 */
export function BackgroundPicture({ src, srcSet, alt = "", className, overlayClassName, children }: BackgroundPictureProps) {
  return (
    <div className={cn("relative", className)}>
      <div className="absolute inset-0 bg-primary" />
      <img
        src={src}
        srcSet={srcSet}
        sizes="100vw"
        alt={alt}
        width={1600}
        height={900}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
        {...({ fetchpriority: "high" } as React.ImgHTMLAttributes<HTMLImageElement>)}
      />
      {overlayClassName && <div className={cn("absolute inset-0", overlayClassName)} />}
      {children}
    </div>
  );
}
