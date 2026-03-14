"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  Calendar,
  BarChart3,
  Folder,
  Loader2,
  FileText,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { toast } from "sonner";

interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  status: string;
  views: number;
  publishedAt: string | null;
  createdAt: string;
  categoryName: string | null;
  categoryId: string | null;
  authorName: string | null;
}

interface BlogCategory {
  id: string;
  name: string;
  slug: string;
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

const emptyForm = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  categoryId: "",
  status: "draft" as string,
};

export default function AdminBlogPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [form, setForm] = useState(emptyForm);

  const fetchBlogs = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (searchQuery) params.set("search", searchQuery);
      if (selectedStatus !== "all") params.set("status", selectedStatus);
      const res = await fetch(`/api/admin/blogs?${params}`);
      const data = await res.json();
      if (res.ok) {
        setBlogs(data.blogs);
        setCategories(data.categories || []);
      }
    } catch {
      toast.error("Gagal memuat artikel");
    } finally {
      setLoading(false);
    }
  }, [searchQuery, selectedStatus]);

  useEffect(() => {
    const timer = setTimeout(() => fetchBlogs(), 300);
    return () => clearTimeout(timer);
  }, [fetchBlogs]);

  function openAdd() {
    setForm(emptyForm);
    setShowAddDialog(true);
  }

  function openEdit(blog: Blog) {
    setSelectedBlog(blog);
    setForm({
      title: blog.title,
      slug: blog.slug,
      excerpt: blog.excerpt || "",
      content: "",
      categoryId: blog.categoryId || "",
      status: blog.status,
    });
    setShowEditDialog(true);
  }

  function openDelete(blog: Blog) {
    setSelectedBlog(blog);
    setShowDeleteDialog(true);
  }

  function updateForm(field: string, value: string) {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "title" && !showEditDialog) {
        next.slug = slugify(value);
      }
      return next;
    });
  }

  async function handleCreate() {
    if (!form.title || !form.slug) {
      toast.error("Judul dan slug wajib diisi");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/admin/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          categoryId: form.categoryId || null,
        }),
      });
      if (res.ok) {
        toast.success("Artikel berhasil dibuat");
        setShowAddDialog(false);
        fetchBlogs();
      } else {
        const err = await res.json();
        toast.error(err.error || "Gagal membuat artikel");
      }
    } catch {
      toast.error("Gagal membuat artikel");
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdate() {
    if (!selectedBlog) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/blogs/${selectedBlog.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          categoryId: form.categoryId || null,
        }),
      });
      if (res.ok) {
        toast.success("Artikel berhasil diperbarui");
        setShowEditDialog(false);
        fetchBlogs();
      } else {
        toast.error("Gagal memperbarui artikel");
      }
    } catch {
      toast.error("Gagal memperbarui artikel");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!selectedBlog) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/blogs/${selectedBlog.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success("Artikel berhasil dihapus");
        setShowDeleteDialog(false);
        fetchBlogs();
      } else {
        toast.error("Gagal menghapus artikel");
      }
    } catch {
      toast.error("Gagal menghapus artikel");
    } finally {
      setSaving(false);
    }
  }

  const blogForm = (
    <div className="grid gap-4 max-h-[60vh] overflow-y-auto pr-1">
      <div className="grid gap-2">
        <Label>Judul *</Label>
        <Input
          value={form.title}
          onChange={(e) => updateForm("title", e.target.value)}
          placeholder="Judul artikel..."
        />
      </div>
      <div className="grid gap-2">
        <Label>Slug *</Label>
        <Input
          value={form.slug}
          onChange={(e) => updateForm("slug", e.target.value)}
          placeholder="judul-artikel"
        />
      </div>
      <div className="grid gap-2">
        <Label>Ringkasan</Label>
        <Textarea
          value={form.excerpt}
          onChange={(e) => updateForm("excerpt", e.target.value)}
          placeholder="Ringkasan singkat..."
          rows={2}
        />
      </div>
      <div className="grid gap-2">
        <Label>Konten</Label>
        <Textarea
          value={form.content}
          onChange={(e) => updateForm("content", e.target.value)}
          placeholder="Konten artikel..."
          rows={6}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label>Kategori</Label>
          <select
            value={form.categoryId}
            onChange={(e) => updateForm("categoryId", e.target.value)}
            className="rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="">Tanpa kategori</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-2">
          <Label>Status</Label>
          <select
            value={form.status}
            onChange={(e) => updateForm("status", e.target.value)}
            className="rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="draft">Draft</option>
            <option value="published">Diterbitkan</option>
          </select>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Blog</h1>
          <p className="text-muted-foreground">
            Kelola artikel blog dan konten untuk pelanggan.
          </p>
        </div>
        <Button onClick={openAdd}>
          <Plus className="mr-2 h-4 w-4" />
          Tulis Artikel Baru
        </Button>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Cari artikel..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-[200px] rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="all">Semua Status</option>
              <option value="published">Diterbitkan</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : blogs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <FileText className="h-12 w-12 mb-3" />
              <p className="text-lg font-medium">Belum ada artikel</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Judul</TableHead>
                  <TableHead>Kategori</TableHead>
                  <TableHead>Penulis</TableHead>
                  <TableHead>Views</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Dibuat</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {blogs.map((blog) => (
                  <TableRow key={blog.id}>
                    <TableCell className="max-w-xs">
                      <p className="font-medium truncate">{blog.title}</p>
                    </TableCell>
                    <TableCell>
                      {blog.categoryName && (
                        <div className="flex items-center gap-2">
                          <Folder className="h-3 w-3 text-muted-foreground" />
                          <span>{blog.categoryName}</span>
                        </div>
                      )}
                    </TableCell>
                    <TableCell>{blog.authorName || "-"}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <BarChart3 className="h-3 w-3 text-muted-foreground" />
                        <span className="font-semibold">
                          {blog.views.toLocaleString()}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          blog.status === "published" ? "default" : "secondary"
                        }
                      >
                        {blog.status === "published" ? "Diterbitkan" : "Draft"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-3 w-3 text-muted-foreground" />
                        <span>
                          {new Date(blog.createdAt).toLocaleDateString("id-ID")}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        {blog.status === "published" && (
                          <Link href={`/blog/${blog.slug}`} target="_blank">
                            <Button size="sm" variant="ghost">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </Link>
                        )}
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => openEdit(blog)}
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-destructive hover:text-destructive"
                          onClick={() => openDelete(blog)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Tulis Artikel Baru</DialogTitle>
            <DialogDescription>Buat konten blog baru.</DialogDescription>
          </DialogHeader>
          {blogForm}
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              Batal
            </DialogClose>
            <Button onClick={handleCreate} disabled={saving}>
              {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Simpan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit Artikel</DialogTitle>
            <DialogDescription>Perbarui informasi artikel.</DialogDescription>
          </DialogHeader>
          {blogForm}
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              Batal
            </DialogClose>
            <Button onClick={handleUpdate} disabled={saving}>
              {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Perbarui
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Hapus Artikel</DialogTitle>
            <DialogDescription>
              Apakah yakin ingin menghapus{" "}
              <strong>{selectedBlog?.title}</strong>?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              Batal
            </DialogClose>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={saving}
            >
              {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Hapus
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
