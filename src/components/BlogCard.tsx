import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Bot, Code, Megaphone, PenTool, Rocket, Search, Sparkles, TrendingUp, type LucideIcon } from "lucide-react";
import { formatDate, type Post } from "@/lib/posts";

const coverIcons: Record<string, LucideIcon> = {
  sparkles: Sparkles, code: Code, rocket: Rocket, search: Search, megaphone: Megaphone, pen: PenTool, bot: Bot, trending: TrendingUp,
};

/**
 * Cover for a post. An uploaded image keeps its own shape and scales to the width of
 * whatever it sits in (nothing is cropped). Posts without an image get a branded
 * gradient, sized by `className` (e.g. an aspect ratio).
 * `frame` holds classes for both cases (rounding, alignment).
 */
export function PostCover({ post, className = "", frame = "", sizes = "(min-width: 768px) 50vw, 100vw", priority = false }: { post: Post; className?: string; frame?: string; sizes?: string; priority?: boolean }) {
  const Icon = coverIcons[post.cover.icon] ?? Sparkles;
  if (post.image) {
    return (
      <div className={`relative overflow-hidden ${frame}`}>
        <Image src={post.image.src} alt={post.image.alt} width={1600} height={700} sizes={sizes} priority={priority} className="block h-auto w-full" />
      </div>
    );
  }
  return (
    <div
      aria-hidden
      className={`relative overflow-hidden ${frame} ${className}`}
      style={{ background: `radial-gradient(120% 120% at 100% 100%, ${post.cover.to} 0%, ${post.cover.from} 70%)` }}
    >
      <div className="absolute inset-0 [background:radial-gradient(circle,rgb(255_255_255/0.16)_1px,transparent_1.5px)_0_0/12px_12px]" />
      <Icon className="absolute bottom-6 right-6 h-20 w-20 text-white/80" strokeWidth={1.2} />
      <span className="absolute left-6 top-6 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{post.category}</span>
    </div>
  );
}

export default function BlogCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(20,30,38,0.25)]">
      <PostCover post={post} className="aspect-[16/7]" sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw" />
      <div className="flex flex-1 flex-col gap-3 p-6">
        <span className="text-[13px] text-subtle">{formatDate(post.date)} · {post.readMins} min read</span>
        <h3 className="text-[22px] font-bold leading-snug tracking-[-0.02em] group-hover:text-brand">{post.title}</h3>
        <p className="text-body">{post.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-1 pt-2 text-[15px] font-semibold">Read article <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
      </div>
    </Link>
  );
}
