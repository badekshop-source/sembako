"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Plus,
  Search,
  MoreVertical,
  Edit2,
  Trash2,
  Eye,
  Loader2,
  Package,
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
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

interface Product {
  id: string;
  categoryId: string | null;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  originalPrice: number | null;
  promoPrice: number | null;
  stock: number;
  unit: string | null;
  images: string[];
  isFeatured: boolean;
  isActive: boolean;
  weight: number | null;
  createdAt: string;
  categoryName: string | null;
}

interface Category {
  id: string;
  name: string;
  slug: string;
}

const emptyForm = {
  name: "",
  slug: "",
  categoryId: "",
  description: "",
  price: 0,
  originalPrice: 0,
  promoPrice: 0,
  stock: 0,
  unit: "pcs",
  weight: 0,
  isFeatured: false,
  isActive: true,
};

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Dialog states
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [form, setForm] = useState(emptyForm);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (searchQuery) params.set("search", searchQuery);
      if (selectedCategory !== "all")
        params.set("categoryId", selectedCategory);

      const res = await fetch(`/api/admin/products?${params}`);
      const data = await res.json();
      if (res.ok) {
        setProducts(data.products);
      }
    } catch {
      toast.error("Gagal memuat produk");
    } finally {
      setLoading(false);
    }
  }, [searchQuery, selectedCategory]);

  const fetchCategories = useCallback(async () => {
    try {
      const res = await fetch("/api/categories");
      const data = await res.json();
      if (res.ok) {
        setCategories(data.categories || data);
      }
    } catch {
      console.error("Failed to fetch categories");
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts();
    }, 300);
    return () => clearTimeout(timer);
  }, [fetchProducts]);

  function openAdd() {
    setForm(emptyForm);
    setShowAddDialog(true);
  }

  function openEdit(product: Product) {
    setSelectedProduct(product);
    setForm({
      name: product.name,
      slug: product.slug,
      categoryId: product.categoryId || "",
      description: product.description || "",
      price: product.price,
      originalPrice: product.originalPrice || 0,
      promoPrice: product.promoPrice || 0,
      stock: product.stock,
      unit: product.unit || "pcs",
      weight: product.weight || 0,
      isFeatured: product.isFeatured,
      isActive: product.isActive,
    });
    setShowEditDialog(true);
  }

  function openDelete(product: Product) {
    setSelectedProduct(product);
    setShowDeleteDialog(true);
  }

  async function handleCreate() {
    if (!form.name || !form.slug || !form.price) {
      toast.error("Nama, slug, dan harga wajib diisi");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          originalPrice: form.originalPrice || null,
          promoPrice: form.promoPrice || null,
          weight: form.weight || null,
          images: [],
        }),
      });
      if (res.ok) {
        toast.success("Produk berhasil ditambahkan");
        setShowAddDialog(false);
        fetchProducts();
      } else {
        const err = await res.json();
        toast.error(err.error || "Gagal menambah produk");
      }
    } catch {
      toast.error("Gagal menambah produk");
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdate() {
    if (!selectedProduct) return;
    if (!form.name || !form.slug || !form.price) {
      toast.error("Nama, slug, dan harga wajib diisi");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/products/${selectedProduct.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          originalPrice: form.originalPrice || null,
          promoPrice: form.promoPrice || null,
          weight: form.weight || null,
          images: selectedProduct.images || [],
        }),
      });
      if (res.ok) {
        toast.success("Produk berhasil diperbarui");
        setShowEditDialog(false);
        fetchProducts();
      } else {
        const err = await res.json();
        toast.error(err.error || "Gagal memperbarui produk");
      }
    } catch {
      toast.error("Gagal memperbarui produk");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!selectedProduct) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/products/${selectedProduct.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success("Produk berhasil dihapus");
        setShowDeleteDialog(false);
        fetchProducts();
      } else {
        toast.error("Gagal menghapus produk");
      }
    } catch {
      toast.error("Gagal menghapus produk");
    } finally {
      setSaving(false);
    }
  }

  function updateForm(field: string, value: string | number | boolean) {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "name" && !showEditDialog) {
        next.slug = slugify(value as string);
      }
      return next;
    });
  }

  const productForm = (
    <div className="grid gap-4 max-h-[60vh] overflow-y-auto pr-1">
      <div className="grid gap-2">
        <Label htmlFor="name">Nama Produk *</Label>
        <Input
          id="name"
          value={form.name}
          onChange={(e) => updateForm("name", e.target.value)}
          placeholder="Contoh: Beras Premium 5kg"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="slug">Slug *</Label>
        <Input
          id="slug"
          value={form.slug}
          onChange={(e) => updateForm("slug", e.target.value)}
          placeholder="beras-premium-5kg"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="category">Kategori</Label>
        <select
          id="category"
          value={form.categoryId}
          onChange={(e) => updateForm("categoryId", e.target.value)}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
        >
          <option value="">Pilih kategori</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="description">Deskripsi</Label>
        <Textarea
          id="description"
          value={form.description}
          onChange={(e) => updateForm("description", e.target.value)}
          placeholder="Deskripsi produk..."
          rows={3}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="price">Harga Jual (Rp) *</Label>
          <Input
            id="price"
            type="number"
            value={form.price}
            onChange={(e) => updateForm("price", parseInt(e.target.value) || 0)}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="originalPrice">Harga Asli (Rp)</Label>
          <Input
            id="originalPrice"
            type="number"
            value={form.originalPrice}
            onChange={(e) =>
              updateForm("originalPrice", parseInt(e.target.value) || 0)
            }
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="promoPrice">Harga Promo (Rp)</Label>
          <Input
            id="promoPrice"
            type="number"
            value={form.promoPrice}
            onChange={(e) =>
              updateForm("promoPrice", parseInt(e.target.value) || 0)
            }
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="stock">Stok</Label>
          <Input
            id="stock"
            type="number"
            value={form.stock}
            onChange={(e) => updateForm("stock", parseInt(e.target.value) || 0)}
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="unit">Satuan</Label>
          <Input
            id="unit"
            value={form.unit}
            onChange={(e) => updateForm("unit", e.target.value)}
            placeholder="pcs, kg, liter, dus"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="weight">Berat (gram)</Label>
          <Input
            id="weight"
            type="number"
            value={form.weight}
            onChange={(e) =>
              updateForm("weight", parseInt(e.target.value) || 0)
            }
          />
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <Switch
            checked={form.isFeatured}
            onCheckedChange={(val) => updateForm("isFeatured", val)}
          />
          <Label>Unggulan</Label>
        </div>
        <div className="flex items-center gap-2">
          <Switch
            checked={form.isActive}
            onCheckedChange={(val) => updateForm("isActive", val)}
          />
          <Label>Aktif</Label>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Produk</h1>
          <p className="text-muted-foreground">
            Kelola produk dan stok toko online Anda.
          </p>
        </div>
        <Button onClick={openAdd}>
          <Plus className="mr-2 h-4 w-4" />
          Tambah Produk
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Cari produk..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-[200px] rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="all">Semua Kategori</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <Package className="h-12 w-12 mb-3" />
              <p className="text-lg font-medium">Belum ada produk</p>
              <p className="text-sm">
                Klik &quot;Tambah Produk&quot; untuk menambah produk baru.
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Produk</TableHead>
                  <TableHead>Kategori</TableHead>
                  <TableHead>Harga</TableHead>
                  <TableHead>Stok</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell className="font-medium">
                      {product.name}
                    </TableCell>
                    <TableCell>{product.categoryName || "-"}</TableCell>
                    <TableCell>
                      Rp {Number(product.price).toLocaleString("id-ID")}
                    </TableCell>
                    <TableCell>
                      <span
                        className={
                          product.stock < 10 ? "text-red-600 font-semibold" : ""
                        }
                      >
                        {product.stock}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={product.isActive ? "default" : "secondary"}
                      >
                        {product.isActive ? "Aktif" : "Nonaktif"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={<Button variant="ghost" size="icon" />}
                        >
                          <MoreVertical className="h-4 w-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Link
                              href={`/produk/${product.slug}`}
                              className="flex items-center"
                            >
                              <Eye className="mr-2 h-4 w-4" />
                              Lihat
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => openEdit(product)}>
                            <Edit2 className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => openDelete(product)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Hapus
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Add Product Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Tambah Produk Baru</DialogTitle>
            <DialogDescription>
              Isi form berikut untuk menambahkan produk baru.
            </DialogDescription>
          </DialogHeader>
          {productForm}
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

      {/* Edit Product Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit Produk</DialogTitle>
            <DialogDescription>
              Perbarui informasi produk di bawah ini.
            </DialogDescription>
          </DialogHeader>
          {productForm}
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

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Hapus Produk</DialogTitle>
            <DialogDescription>
              Apakah Anda yakin ingin menghapus{" "}
              <strong>{selectedProduct?.name}</strong>? Tindakan ini tidak dapat
              dibatalkan.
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
              {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Hapus
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
