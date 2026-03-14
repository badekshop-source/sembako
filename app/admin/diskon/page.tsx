"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Plus,
  Edit2,
  Trash2,
  Copy,
  Calendar,
  Tag,
  Loader2,
  Ticket,
} from "lucide-react";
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
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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

interface Discount {
  id: string;
  code: string;
  type: "percentage" | "fixed";
  value: number;
  minOrderAmount: number | null;
  maxDiscountAmount: number | null;
  usageLimit: number | null;
  usedCount: number;
  validFrom: string;
  validTo: string;
  isActive: boolean;
  description: string | null;
}

const emptyForm = {
  code: "",
  type: "percentage" as "percentage" | "fixed",
  value: 0,
  minOrderAmount: 0,
  maxDiscountAmount: 0,
  usageLimit: 0,
  validFrom: "",
  validTo: "",
  isActive: true,
  description: "",
};

export default function AdminDiscountsPage() {
  const [discounts, setDiscounts] = useState<Discount[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedDiscount, setSelectedDiscount] = useState<Discount | null>(
    null,
  );
  const [form, setForm] = useState(emptyForm);

  const fetchDiscounts = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/discounts");
      const data = await res.json();
      if (res.ok) setDiscounts(data.discounts);
    } catch {
      toast.error("Gagal memuat diskon");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDiscounts();
  }, [fetchDiscounts]);

  const copyToClipboard = async (code: string) => {
    await navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  function formatDate(d: string) {
    if (!d) return "";
    return new Date(d).toISOString().split("T")[0];
  }

  function openAdd() {
    setForm(emptyForm);
    setShowAddDialog(true);
  }

  function openEdit(d: Discount) {
    setSelectedDiscount(d);
    setForm({
      code: d.code,
      type: d.type,
      value: d.value,
      minOrderAmount: d.minOrderAmount || 0,
      maxDiscountAmount: d.maxDiscountAmount || 0,
      usageLimit: d.usageLimit || 0,
      validFrom: formatDate(d.validFrom),
      validTo: formatDate(d.validTo),
      isActive: d.isActive,
      description: d.description || "",
    });
    setShowEditDialog(true);
  }

  function openDelete(d: Discount) {
    setSelectedDiscount(d);
    setShowDeleteDialog(true);
  }

  async function handleCreate() {
    if (!form.code || !form.value || !form.validFrom || !form.validTo) {
      toast.error("Kode, nilai, tanggal mulai dan berakhir wajib diisi");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/admin/discounts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          minOrderAmount: form.minOrderAmount || null,
          maxDiscountAmount: form.maxDiscountAmount || null,
          usageLimit: form.usageLimit || null,
        }),
      });
      if (res.ok) {
        toast.success("Diskon berhasil dibuat");
        setShowAddDialog(false);
        fetchDiscounts();
      } else {
        const err = await res.json();
        toast.error(err.error || "Gagal membuat diskon");
      }
    } catch {
      toast.error("Gagal membuat diskon");
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdate() {
    if (!selectedDiscount) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/discounts/${selectedDiscount.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          minOrderAmount: form.minOrderAmount || null,
          maxDiscountAmount: form.maxDiscountAmount || null,
          usageLimit: form.usageLimit || null,
        }),
      });
      if (res.ok) {
        toast.success("Diskon berhasil diperbarui");
        setShowEditDialog(false);
        fetchDiscounts();
      } else {
        toast.error("Gagal memperbarui diskon");
      }
    } catch {
      toast.error("Gagal memperbarui diskon");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!selectedDiscount) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/discounts/${selectedDiscount.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success("Diskon berhasil dihapus");
        setShowDeleteDialog(false);
        fetchDiscounts();
      } else {
        toast.error("Gagal menghapus diskon");
      }
    } catch {
      toast.error("Gagal menghapus diskon");
    } finally {
      setSaving(false);
    }
  }

  const discountForm = (
    <div className="grid gap-4 max-h-[60vh] overflow-y-auto pr-1">
      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label>Kode Diskon *</Label>
          <Input
            value={form.code}
            onChange={(e) =>
              setForm({ ...form, code: e.target.value.toUpperCase() })
            }
            placeholder="DISKON10"
          />
        </div>
        <div className="grid gap-2">
          <Label>Tipe *</Label>
          <select
            value={form.type}
            onChange={(e) =>
              setForm({
                ...form,
                type: e.target.value as "percentage" | "fixed",
              })
            }
            className="rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="percentage">Persentase (%)</option>
            <option value="fixed">Nominal (Rp)</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label>Nilai {form.type === "percentage" ? "(%)" : "(Rp)"} *</Label>
          <Input
            type="number"
            value={form.value}
            onChange={(e) =>
              setForm({ ...form, value: parseInt(e.target.value) || 0 })
            }
          />
        </div>
        <div className="grid gap-2">
          <Label>Min. Order (Rp)</Label>
          <Input
            type="number"
            value={form.minOrderAmount}
            onChange={(e) =>
              setForm({
                ...form,
                minOrderAmount: parseInt(e.target.value) || 0,
              })
            }
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label>Max. Diskon (Rp)</Label>
          <Input
            type="number"
            value={form.maxDiscountAmount}
            onChange={(e) =>
              setForm({
                ...form,
                maxDiscountAmount: parseInt(e.target.value) || 0,
              })
            }
          />
        </div>
        <div className="grid gap-2">
          <Label>Batas Penggunaan</Label>
          <Input
            type="number"
            value={form.usageLimit}
            onChange={(e) =>
              setForm({ ...form, usageLimit: parseInt(e.target.value) || 0 })
            }
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label>Berlaku Dari *</Label>
          <Input
            type="date"
            value={form.validFrom}
            onChange={(e) => setForm({ ...form, validFrom: e.target.value })}
          />
        </div>
        <div className="grid gap-2">
          <Label>Berlaku Sampai *</Label>
          <Input
            type="date"
            value={form.validTo}
            onChange={(e) => setForm({ ...form, validTo: e.target.value })}
          />
        </div>
      </div>
      <div className="grid gap-2">
        <Label>Deskripsi</Label>
        <Textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Deskripsi diskon..."
          rows={2}
        />
      </div>
      <div className="flex items-center gap-2">
        <Switch
          checked={form.isActive}
          onCheckedChange={(val) => setForm({ ...form, isActive: val })}
        />
        <Label>Aktif</Label>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Kupon & Diskon</h1>
          <p className="text-muted-foreground">
            Kelola kode diskon dan promosi untuk pelanggan.
          </p>
        </div>
        <Button onClick={openAdd}>
          <Plus className="mr-2 h-4 w-4" />
          Buat Diskon Baru
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : discounts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <Ticket className="h-12 w-12 mb-3" />
              <p className="text-lg font-medium">Belum ada diskon</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Kode</TableHead>
                  <TableHead>Tipe</TableHead>
                  <TableHead>Min. Order</TableHead>
                  <TableHead>Validitas</TableHead>
                  <TableHead>Penggunaan</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {discounts.map((d) => (
                  <TableRow key={d.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="font-mono">
                          {d.code}
                        </Badge>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(d.code)}
                        >
                          <Copy
                            className={`h-3 w-3 ${copiedCode === d.code ? "text-green-600" : ""}`}
                          />
                        </Button>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          d.type === "percentage" ? "default" : "secondary"
                        }
                      >
                        {d.type === "percentage"
                          ? `${d.value}%`
                          : `Rp ${d.value.toLocaleString("id-ID")}`}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      Rp {(d.minOrderAmount || 0).toLocaleString("id-ID")}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm">
                        <Calendar className="h-3 w-3 text-muted-foreground" />
                        {formatDate(d.validFrom)} - {formatDate(d.validTo)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Tag className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">
                            {d.usedCount} / {d.usageLimit || "∞"}
                          </span>
                        </div>
                        {d.usageLimit && (
                          <div className="w-full bg-secondary rounded-full h-2">
                            <div
                              className="bg-primary h-2 rounded-full"
                              style={{
                                width: `${Math.min((d.usedCount / d.usageLimit) * 100, 100)}%`,
                              }}
                            />
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={d.isActive ? "default" : "secondary"}>
                        {d.isActive ? "Aktif" : "Nonaktif"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => openEdit(d)}
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-destructive hover:text-destructive"
                          onClick={() => openDelete(d)}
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

      {/* Add Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Buat Diskon Baru</DialogTitle>
            <DialogDescription>
              Isi form untuk membuat kode diskon baru.
            </DialogDescription>
          </DialogHeader>
          {discountForm}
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

      {/* Edit Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit Diskon</DialogTitle>
            <DialogDescription>Perbarui informasi diskon.</DialogDescription>
          </DialogHeader>
          {discountForm}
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

      {/* Delete Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Hapus Diskon</DialogTitle>
            <DialogDescription>
              Apakah yakin ingin menghapus kode{" "}
              <strong>{selectedDiscount?.code}</strong>?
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
