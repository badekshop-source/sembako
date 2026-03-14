"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Search,
  Star,
  StarHalf,
  Eye,
  EyeOff,
  CheckCircle,
  Trash2,
  ThumbsUp,
  ThumbsDown,
  Loader2,
  MessageSquare,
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
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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

interface Review {
  id: string;
  rating: number;
  comment: string;
  isVisible: boolean;
  createdAt: string;
  productName: string;
  customerName: string;
  customerEmail: string;
}

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVisibility, setSelectedVisibility] = useState("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);

  const fetchReviews = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (searchQuery) params.set("search", searchQuery);
      if (selectedVisibility !== "all")
        params.set("visibility", selectedVisibility);
      const res = await fetch(`/api/admin/reviews?${params}`);
      const data = await res.json();
      if (res.ok) setReviews(data.reviews);
    } catch {
      toast.error("Gagal memuat review");
    } finally {
      setLoading(false);
    }
  }, [searchQuery, selectedVisibility]);

  useEffect(() => {
    const timer = setTimeout(() => fetchReviews(), 300);
    return () => clearTimeout(timer);
  }, [fetchReviews]);

  async function toggleVisibility(review: Review) {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/reviews/${review.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isVisible: !review.isVisible }),
      });
      if (res.ok) {
        toast.success(
          review.isVisible ? "Review disembunyikan" : "Review ditampilkan",
        );
        fetchReviews();
      } else {
        toast.error("Gagal mengubah visibilitas review");
      }
    } catch {
      toast.error("Gagal mengubah visibilitas review");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!selectedReview) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/reviews/${selectedReview.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success("Review berhasil dihapus");
        setShowDeleteDialog(false);
        fetchReviews();
      } else {
        toast.error("Gagal menghapus review");
      }
    } catch {
      toast.error("Gagal menghapus review");
    } finally {
      setSaving(false);
    }
  }

  const renderStars = (rating: number) => (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((star) => {
        if (rating >= star)
          return (
            <Star
              key={star}
              className="h-4 w-4 fill-yellow-400 text-yellow-400"
            />
          );
        if (rating >= star - 0.5)
          return (
            <StarHalf
              key={star}
              className="h-4 w-4 fill-yellow-400 text-yellow-400"
            />
          );
        return <Star key={star} className="h-4 w-4 text-muted-foreground" />;
      })}
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Review Produk</h1>
        <p className="text-muted-foreground">
          Kelola review pelanggan dan moderasi konten.
        </p>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Cari review..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={selectedVisibility}
              onChange={(e) => setSelectedVisibility(e.target.value)}
              className="w-[200px] rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="all">Semua</option>
              <option value="visible">Terlihat</option>
              <option value="hidden">Tersembunyi</option>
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
          ) : reviews.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <MessageSquare className="h-12 w-12 mb-3" />
              <p className="text-lg font-medium">Belum ada review</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Produk</TableHead>
                  <TableHead>Pelanggan</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Komentar</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Tanggal</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reviews.map((review) => (
                  <TableRow key={review.id}>
                    <TableCell className="font-medium">
                      {review.productName}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>
                            {review.customerName?.charAt(0) || "?"}
                          </AvatarFallback>
                        </Avatar>
                        <span>
                          {review.customerName || review.customerEmail}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {renderStars(review.rating)}
                        <span className="font-semibold">
                          ({review.rating}/5)
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-xs">
                      <p className="text-sm line-clamp-2">{review.comment}</p>
                    </TableCell>
                    <TableCell>
                      {review.isVisible ? (
                        <Badge variant="default">Terlihat</Badge>
                      ) : (
                        <Badge variant="secondary">Tersembunyi</Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      {new Date(review.createdAt).toLocaleDateString("id-ID")}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => toggleVisibility(review)}
                          disabled={saving}
                        >
                          {review.isVisible ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-destructive hover:text-destructive"
                          onClick={() => {
                            setSelectedReview(review);
                            setShowDeleteDialog(true);
                          }}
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

      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Hapus Review</DialogTitle>
            <DialogDescription>
              Apakah yakin ingin menghapus review dari{" "}
              <strong>{selectedReview?.customerName}</strong> untuk{" "}
              <strong>{selectedReview?.productName}</strong>?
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
