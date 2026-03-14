'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Eye, User, Loader2, BookOpen, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage?: string;
  views: number;
  publishedAt: string;
  category?: { id: string; name: string; slug: string };
  author?: { id: string; name: string; avatar?: string };
}

interface BlogCategory {
  id: string;
  name: string;
  slug: string;
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date));
}

function BlogSkeleton() {
  return (
    <Card className="overflow-hidden">
      <Skeleton className="aspect-[16/10] w-full" />
      <CardContent className="space-y-3 p-5">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-5 w-4/5" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/3" />
      </CardContent>
    </Card>
  );
}

export default function BlogListingPage() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchBlogs = async () => {
      setIsLoading(true);
      try {
        const params = new URLSearchParams({ page: String(page), limit: '12' });
        if (activeCategory !== 'all') {
          params.set('category', activeCategory);
        }
        const res = await fetch(`/api/blogs?${params}`);
        if (res.ok) {
          const data = await res.json();
          setBlogs(data.blogs || []);
          setCategories(data.categories || []);
          setTotalPages(data.pagination?.totalPages || 1);
        }
      } catch (error) {
        console.error('Failed to fetch blogs:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBlogs();
  }, [activeCategory, page]);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mx-auto max-w-2xl text-center mb-10">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Blog & Artikel</h1>
        <p className="mt-3 text-muted-foreground">
          Tips belanja hemat, resep masakan, dan info terbaru seputar kebutuhan pokok
        </p>
      </div>

      {/* Category Filter */}
      {categories.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide justify-center">
          <Button
            variant={activeCategory === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => { setActiveCategory('all'); setPage(1); }}
          >
            Semua
          </Button>
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={activeCategory === cat.slug ? 'default' : 'outline'}
              size="sm"
              onClick={() => { setActiveCategory(cat.slug); setPage(1); }}
              className="whitespace-nowrap"
            >
              {cat.name}
            </Button>
          ))}
        </div>
      )}

      {/* Loading */}
      {isLoading && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <BlogSkeleton key={i} />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && blogs.length === 0 && (
        <div className="text-center py-20">
          <BookOpen className="h-20 w-20 text-muted-foreground/40 mx-auto mb-6" />
          <h2 className="text-xl font-semibold mb-2">Belum ada artikel</h2>
          <p className="text-muted-foreground">
            Artikel akan segera hadir. Nantikan tips dan promo menarik dari kami!
          </p>
        </div>
      )}

      {/* Blog Grid */}
      {!isLoading && blogs.length > 0 && (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => (
              <Link key={blog.id} href={`/blog/${blog.slug}`}>
                <Card className="group overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg h-full">
                  {/* Cover Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                    {blog.coverImage ? (
                      <Image
                        src={blog.coverImage}
                        alt={blog.title}
                        fill
                        className="object-cover transition-transform group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <BookOpen className="h-12 w-12 text-muted-foreground/30" />
                      </div>
                    )}
                    {blog.category && (
                      <Badge className="absolute top-3 left-3" variant="secondary">
                        {blog.category.name}
                      </Badge>
                    )}
                  </div>

                  <CardContent className="p-5">
                    <h2 className="font-semibold text-lg line-clamp-2 group-hover:text-primary transition-colors">
                      {blog.title}
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                      {blog.excerpt}
                    </p>

                    <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-3">
                        {blog.author && (
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {blog.author.name}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {formatDate(blog.publishedAt)}
                        </span>
                      </div>
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {blog.views}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-8">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
              >
                Sebelumnya
              </Button>
              <span className="text-sm text-muted-foreground px-4">
                Halaman {page} dari {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
              >
                Selanjutnya
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
