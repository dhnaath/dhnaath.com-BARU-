import React, { useState } from 'react';
import {
  Instagram,
  Twitter,
  Facebook,
  Youtube,
  MoreHorizontal,
  BadgeCheck,
  Heart,
  MessageCircle,
  Share2,
  Play,
  ThumbsUp,
  Music2,
} from 'lucide-react';

export interface SocialPost {
  id?: string;
  platform: 'instagram' | 'twitter' | 'facebook' | 'tiktok' | 'youtube';
  username: string;
  verified?: boolean;
  avatar?: string;
  image: string;
  href: string;
  caption?: string;
  title?: string;
  timestamp?: string;
}

export interface SocialGridProps {
  posts: SocialPost[];
  title?: string;
  activePlatform?: SocialPost['platform'] | null;
}

function AvatarImage({
  src,
  username,
  sizeClass,
}: {
  src?: string;
  username: string;
  sizeClass: string;
}) {
  const [failed, setFailed] = useState(false);
  const initials = username
    .replace(/^@/, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || 'DA';

  if (!src || failed) {
    return (
      <span
        aria-hidden="true"
        className={`${sizeClass} inline-flex shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-text)]/10 text-[10px] font-semibold tracking-tight text-[var(--color-text)]`}
      >
        {initials}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={username}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${sizeClass} shrink-0 rounded-full object-cover`}
    />
  );
}

// --- Kartu khusus per platform ---

function InstagramCard({ post }: { post: SocialPost }) {
  return (
    <a
      href={post.href}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-[220px] shrink-0 overflow-hidden rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] backdrop-blur-md transition-opacity hover:opacity-90"
    >
      <div className="flex items-center gap-2 px-3 py-2.5">
        <AvatarImage src={post.avatar} username={post.username} sizeClass="w-7 h-7" />
        <span className="flex items-center gap-1 truncate text-xs font-semibold text-[var(--color-text)]">
          {post.username}
          {post.verified && (
            <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-blue-500" />
          )}
        </span>
        <MoreHorizontal className="ml-auto h-4 w-4 shrink-0 text-[var(--color-text-muted)]" />
      </div>
      <div className="aspect-square overflow-hidden">
        <img
          src={post.image}
          alt={post.caption ?? post.username}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex items-center gap-3 px-3 py-2">
        <Heart className="h-4 w-4 text-[var(--color-text)]" />
        <MessageCircle className="h-4 w-4 text-[var(--color-text)]" />
        <Share2 className="h-4 w-4 text-[var(--color-text)]" />
      </div>
    </a>
  );
}

function TwitterCard({ post }: { post: SocialPost }) {
  return (
    <a
      href={post.href}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-[280px] shrink-0 overflow-hidden rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] p-3 backdrop-blur-md transition-opacity hover:opacity-90"
    >
      <div className="mb-2 flex items-center gap-2">
        <AvatarImage src={post.avatar} username={post.username} sizeClass="w-8 h-8" />
        <div className="flex flex-col leading-tight">
          <span className="flex items-center gap-1 text-xs font-bold text-[var(--color-text)]">
            {post.username}
            {post.verified && <BadgeCheck className="h-3.5 w-3.5 text-blue-500" />}
          </span>
          <span className="text-[10px] text-[var(--color-text-muted)]">
            @{post.username} · {post.timestamp ?? '1h'}
          </span>
        </div>
      </div>
      {post.caption && (
        <p className="mb-2 text-xs leading-snug text-[var(--color-text)]">
          {post.caption}
        </p>
      )}
      <div className="mb-2 aspect-video overflow-hidden rounded-[10px]">
        <img
          src={post.image}
          alt={post.caption ?? post.username}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex items-center gap-4 text-[var(--color-text-muted)]">
        <MessageCircle className="h-3.5 w-3.5" />
        <Share2 className="h-3.5 w-3.5" />
        <Heart className="h-3.5 w-3.5" />
      </div>
    </a>
  );
}

function FacebookCard({ post }: { post: SocialPost }) {
  return (
    <a
      href={post.href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex w-[280px] shrink-0 flex-col overflow-hidden rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] backdrop-blur-md transition-opacity hover:opacity-90"
    >
      <div className="flex items-center gap-2 px-3 py-2.5">
        <AvatarImage src={post.avatar} username={post.username} sizeClass="w-8 h-8" />
        <div className="flex flex-col leading-tight">
          <span className="text-xs font-bold text-[var(--color-text)]">
            {post.username}
          </span>
          <span className="text-[10px] text-[var(--color-text-muted)]">
            {post.timestamp ?? '2 jam'} · 🌐
          </span>
        </div>
      </div>
      {post.caption && (
        <p className="px-3 pb-2 text-xs leading-snug text-[var(--color-text)]">
          {post.caption}
        </p>
      )}
      <div className="mt-auto aspect-[4/3] overflow-hidden">
        <img
          src={post.image}
          alt={post.caption ?? post.username}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex items-center justify-around border-t border-[var(--color-border)] px-3 py-2 text-[var(--color-text-muted)]">
        <ThumbsUp className="h-4 w-4" />
        <MessageCircle className="h-4 w-4" />
        <Share2 className="h-4 w-4" />
      </div>
    </a>
  );
}

function TikTokCard({ post }: { post: SocialPost }) {
  return (
    <a
      href={post.href}
      target="_blank"
      rel="noopener noreferrer"
      className="relative block aspect-[9/16] w-[160px] shrink-0 overflow-hidden rounded-[14px] border border-[var(--color-border)] transition-opacity hover:opacity-90"
    >
      <img
        src={post.image}
        alt={post.caption ?? post.username}
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
      <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/25 backdrop-blur-sm">
        <Play className="h-5 w-5 fill-white text-white" />
      </div>
      <div className="absolute right-0 bottom-0 left-0 p-2.5">
        <span className="text-xs font-semibold text-white">@{post.username}</span>
      </div>
      <div className="absolute right-2 bottom-12 flex flex-col items-center gap-3 text-white">
        <Heart className="h-5 w-5" />
        <MessageCircle className="h-5 w-5" />
        <Share2 className="h-5 w-5" />
      </div>
    </a>
  );
}

function YoutubeCard({ post }: { post: SocialPost }) {
  return (
    <a
      href={post.href}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-[260px] shrink-0 rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] p-2.5 backdrop-blur-md transition-opacity hover:opacity-90"
    >
      <div className="relative mb-2 aspect-video overflow-hidden rounded-[10px]">
        <img
          src={post.image}
          alt={post.title ?? post.caption ?? 'Video'}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black/55">
            <Play className="h-5 w-5 fill-white text-white" />
          </div>
        </div>
      </div>
      <div className="flex gap-2">
        <AvatarImage src={post.avatar} username={post.username} sizeClass="w-8 h-8" />
        <div className="flex flex-col leading-tight">
          <span className="line-clamp-2 text-xs font-semibold text-[var(--color-text)]">
            {post.title ?? post.caption ?? 'Video'}
          </span>
          <span className="mt-1 text-[10px] text-[var(--color-text-muted)]">
            {post.username}
          </span>
        </div>
      </div>
    </a>
  );
}

const PLATFORM_CONFIG: Record<
  SocialPost['platform'],
  { label: string; icon: React.ElementType; Card: React.ElementType }
> = {
  twitter: { label: 'X', icon: Twitter, Card: TwitterCard },
  facebook: { label: 'Facebook', icon: Facebook, Card: FacebookCard },
  instagram: { label: 'Instagram', icon: Instagram, Card: InstagramCard },
  tiktok: { label: 'TikTok', icon: Music2, Card: TikTokCard },
  youtube: { label: 'YouTube', icon: Youtube, Card: YoutubeCard },
};

export default function SocialGrid({
  posts,
  title = 'Media Sosial',
  activePlatform = null,
}: SocialGridProps) {
  const baseOrder: SocialPost['platform'][] = [
    'twitter',
    'facebook',
    'instagram',
    'tiktok',
    'youtube',
  ];

  const platformOrder = activePlatform
    ? [activePlatform]
    : baseOrder;

  return (
    <div className="w-full">
      <h3 className="mb-6 text-lg font-semibold text-[var(--color-text)]">
        {title}
      </h3>
      <div className="flex flex-col gap-8">
        {platformOrder.map((platform) => {
          const config = PLATFORM_CONFIG[platform];
          const platformPosts = posts.filter((p) => p.platform === platform);
          if (platformPosts.length === 0) return null;
          const Icon = config.icon;
          const Card = config.Card;
          return (
            <div key={platform}>
              <div className="mb-3 flex items-center gap-2">
                <Icon className="h-4 w-4 text-[var(--color-text-muted)]" />
                <span className="text-xs uppercase tracking-[0.15em] text-[var(--color-text-muted)]">
                  {config.label}
                </span>
              </div>
              <div
                onPointerDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
                className="hide-scrollbar flex gap-4 overflow-x-auto pb-2"
              >
                {platformPosts.map((post, i) => (
                  <Card
                    key={post.id ?? `${post.platform}-${post.username}-${i}`}
                    post={post}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
