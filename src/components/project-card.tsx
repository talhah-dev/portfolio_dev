/* eslint-disable @next/next/no-img-element */
"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Markdown from "react-markdown";

const emptySubscribe = () => () => {};

function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return <div className="w-full h-48 bg-muted" />;
  }

  return (
    <img
      src={src}
      alt={alt}
      className="w-full h-48 object-cover"
      onError={() => setImageError(true)}
    />
  );
}

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
  image?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  image,
  video,
  links,
  className,
}: Props) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!isVideoOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsVideoOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isVideoOpen]);

  return (
    <>
      <div
        className={cn(
          "group flex flex-col h-full border border-border rounded-xl overflow-hidden hover:ring-2 hover:ring-muted transition-all duration-200 cursor-pointer",
          className
        )}
      >
        <div className="relative shrink-0">
          {video ? (
            <button
              type="button"
              onClick={() => setIsVideoOpen(true)}
              className="relative block w-full h-48 overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={`Preview ${title} video`}
            >
              <video
                src={video}
                autoPlay
                loop
                muted
                playsInline
                onContextMenu={(e) => e.preventDefault()}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/75 text-white border border-white/20 px-3 py-1.5 text-xs font-medium backdrop-blur-xs shadow-lg transform scale-95 group-hover:scale-100 transition-transform duration-200">
                  <Maximize2 className="size-3.5" aria-hidden />
                  View
                </span>
              </div>
            </button>
          ) : (
            <Link
              href={href || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              {image ? (
                <ProjectImage src={image} alt={title} />
              ) : (
                <div className="w-full h-48 bg-muted" />
              )}
            </Link>
          )}
          {links && links.length > 0 && (
            <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5">
              {links.map((item, idx) => (
                <Link
                  href={item.href}
                  key={idx}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`${title} ${item.type}`}
                  title={item.type}
                  className="size-7 rounded-full flex items-center justify-center bg-black/80 text-white hover:bg-black border border-white/15 backdrop-blur-xs shadow-sm transition-transform duration-150 hover:scale-105"
                >
                  {item.icon}
                </Link>
              ))}
            </div>
          )}
        </div>
        <Link
          href={href || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="p-6 flex flex-col gap-3 flex-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-col gap-1">
              <h3 className="font-semibold group-hover:underline underline-offset-4">
                {title}
              </h3>
              <time className="text-xs text-muted-foreground">{dates}</time>
            </div>
            <span
              className="text-muted-foreground group-hover:text-foreground transition-colors"
              aria-hidden
            >
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          <div className="text-xs flex-1 prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <Markdown>{description}</Markdown>
          </div>
          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-auto">
              {tags.map((tag) => (
                <Badge
                  key={tag}
                  className="text-[11px] font-medium border border-border h-6 w-fit px-2"
                  variant="outline"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </Link>
      </div>
      {mounted &&
        createPortal(
          <AnimatePresence>
            {isVideoOpen && video && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                onClick={() => setIsVideoOpen(false)}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
                role="dialog"
                aria-modal="true"
                aria-label={`${title} video preview`}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-4xl rounded-2xl overflow-hidden border border-white/15 bg-zinc-950 shadow-2xl"
                >
                  <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                    <span className="text-sm font-medium text-white">
                      {title}
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsVideoOpen(false)}
                      className="size-8 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                      aria-label="Close video preview"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                  <video
                    src={video}
                    autoPlay
                    loop
                    controls
                    controlsList="nodownload"
                    playsInline
                    onContextMenu={(e) => e.preventDefault()}
                    className="w-full max-h-[80vh] object-contain bg-black"
                  />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
