'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Calendar, Eye, User, Clock, BookOpen, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  views: number;
  publishedAt: string;
  metaTitle?: string;
  metaDescription?: string;
  category?: { id: string; name: string; slug: string };
  author?: { id: string; name: string; avatar?: string };
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date));
}

function estimateReadTime(content: string) {
  const words = content.split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export default function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const [blog, setBlog] = useState<BlogPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlog = async () => {
      const { slug } = await params;
      setIsLoading(true);
      try {
        const res = await fetch(`/api/blogs/${slug}`);
        if (!res.ok) {
          setError(res.status === 404 ? 'Artikel tidak ditemukan' : 'Gagal memuat artikel');
          return;
        }
        const data = await res.json();
        setBlog(data.blog);
      } catch {
        setError('Terjadi kesalahan saat memuat artikel');
      } finally {
        setIsLoading(false);
      }
    };
    fetchBlog();
  }, [params]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-32">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-3 text-muted-foreground">Memuat artikel...</span>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <BookOpen className="h-20 w-20 text-muted-foreground/40 mx-auto mb-6" />
          <h1 className="text-2xl font-bold mb-2">{error || 'Artikel tidak ditemukan'}</h1>
          <p className="text-muted-foreground mb-8">
            Artikel yang Anda cari tidak tersedia atau sudah dihapus.
          </p>
          <Link href="/blog">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Kembali ke Blog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const readTime = estimateReadTime(blog.content);

  return (
    <article className="container mx-auto px-4 py-8 max-w-3xl">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-primary">Beranda</Link>
        <span>/</span>
        <Link href="/blog" className="hover:text-primary">Blog</Link>
        <span>/</span>
        <span className="text-foreground line-clamp-1">{blog.title}</span>
      </nav>

      {/* Category Badge */}
      {blog.category && (
        <Link href={`/blog?category=${blog.category.slug}`}>
          <Badge variant="secondary" className="mb-4">
            {blog.category.name}
          </Badge>
        </Link>
      )}

      {/* Title */}
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl leading-tight">
        {blog.title}
      </h1>

      {/* Meta */}
      <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-muted-foreground">
        {blog.author && (
          <span className="flex items-center gap-1.5">
            <User className="h-4 w-4" />
            {blog.author.name}
          </span>
        )}
        <span className="flex items-center gap-1.5">
          <Calendar className="h-4 w-4" />
          {formatDate(blog.publishedAt)}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock className="h-4 w-4" />
          {readTime} menit baca
        </span>
        <span className="flex items-center gap-1.5">
          <Eye className="h-4 w-4" />
          {blog.views} views
        </span>
      </div>

      <Separator className="my-8" />

      {/* Cover Image */}
      {blog.coverImage && (
        <div className="relative aspect-[16/9] overflow-hidden rounded-xl mb-8 bg-muted">
          <Image
            src={blog.coverImage}
            alt={blog.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Content */}
      <div
        className="prose prose-neutral dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-primary prose-img:rounded-xl"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />

      <Separator className="my-10" />

      {/* Back to Blog */}
      <div className="text-center">
        <Link href="/blog">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Blog
          </Button>
        </Link>
      </div>
    </article>
  );
}
