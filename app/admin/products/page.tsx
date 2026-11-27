'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Plus, Trash2, ExternalLink, X, Upload, Check, Loader2, Edit3 } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatPrice } from '@/lib/utils';
import { PillButton } from '@/components/ui/PillButton';
import { Product } from '@/types';

export default function AdminProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct, fetchProducts } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const editFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Form states for Create
  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState('jackets');
  const [price, setPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [sizes, setSizes] = useState('S, M, L, XL');
  const [colors, setColors] = useState('Obsidian Black, Slate Grey');
  const [description, setDescription] = useState('');
  const [stockPerSize, setStockPerSize] = useState('5');
  const [isUploading, setIsUploading] = useState(false);

  // Form states for Edit
  const [editTitle, setEditTitle] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [editCategoryId, setEditCategoryId] = useState('');
  const [editImageUrl, setEditImageUrl] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [isEditUploading, setIsEditUploading] = useState(false);

  const openEditModal = (prod: Product) => {
    setEditingProduct(prod);
    setEditTitle(prod.title);
    setEditPrice(prod.price.toString());
    setEditCategoryId(prod.categoryId);
    setEditImageUrl(prod.images[0] || '');
    setEditDescription(prod.description);
  };

  // File upload handler
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, isEdit = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (isEdit) setIsEditUploading(true);
    else setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        throw new Error('Rasm yuklashda xatolik yuz berdi');
      }

      const data = await res.json();
      if (isEdit) {
        setEditImageUrl(data.url);
      } else {
        setImageUrl(data.url);
      }
    } catch (err: any) {
      alert(err.message || 'Xatolik yuz berdi');
    } finally {
      if (isEdit) setIsEditUploading(false);
      else setIsUploading(false);
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price) return;

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const parsedSizes = sizes.split(',').map((s) => s.trim()).filter(Boolean);
    const parsedColors = colors.split(',').map((c) => ({
      name: c.trim(),
      hex: '#0D1216',
    })).filter((c) => Boolean(c.name));

    const defaultStock = parseInt(stockPerSize, 10) || 5;

    const variants = [];
    for (const size of parsedSizes) {
      for (const color of parsedColors) {
        variants.push({
          id: `var-${Date.now()}-${size}-${color.name}`,
          size,
          colorName: color.name,
          colorHex: color.hex,
          stockCount: defaultStock,
        });
      }
    }

    const newProduct: Product = {
      id: 'prod-' + Date.now(),
      title,
      slug: slug || 'product-' + Date.now(),
      price: parseInt(price.replace(/\D/g, ''), 10) || 500000,
      currency: 'UZS',
      categoryId,
      categoryName: categoryId.charAt(0).toUpperCase() + categoryId.slice(1),
      description: description || 'Zamonaviy yuqori sifatli kiyim.',
      details: {
        composition: '100% Premium Cotton / Technical Polyamide.',
        care: ['30°C da yuving', 'Oqartiruvchi ishlatmang'],
        origin: 'Atelier Tashkent',
        modelMeasurements: 'Model bo‘yi 185sm, L o‘lcham',
      },
      deliveryInfo: 'Toshkent bo‘ylab 24 soat ichida kuryer bilan yetkaziladi.',
      images: [
        imageUrl ||
          'https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=1200&auto=format&fit=crop',
      ],
      availableSizes: parsedSizes.length > 0 ? parsedSizes : ['S', 'M', 'L'],
      availableColors: parsedColors.length > 0 ? parsedColors : [{ name: 'Black', hex: '#000000' }],
      variants,
      isActive: true,
      isNewArrival: true,
    };

    await addProduct(newProduct);
    setIsModalOpen(false);

    // Reset fields
    setTitle('');
    setPrice('');
    setImageUrl('');
    setDescription('');
  };

  const handleUpdateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct || !editTitle || !editPrice) return;

    const updated: Product = {
      ...editingProduct,
      title: editTitle,
      price: parseInt(editPrice.replace(/\D/g, ''), 10) || editingProduct.price,
      categoryId: editCategoryId,
      categoryName: editCategoryId.charAt(0).toUpperCase() + editCategoryId.slice(1),
      description: editDescription,
      images: editImageUrl ? [editImageUrl, ...editingProduct.images.slice(1)] : editingProduct.images,
    };

    await updateProduct(updated);
    setEditingProduct(null);
  };

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E4E3E1]">
        <div>
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#6B6B66] font-semibold block mb-1">
            Katalog Boshqaruvi
          </span>
          <h1 className="text-2xl sm:text-3xl font-medium text-[#0D1216]">
            Mahsulotlar ({products.length})
          </h1>
        </div>

        <PillButton
          variant="primary"
          size="md"
          onClick={() => setIsModalOpen(true)}
          className="cursor-pointer"
        >
          <Plus size={16} className="mr-1.5" />
          <span>Yangi Mahsulot Qo‘shish</span>
        </PillButton>
      </div>

      {/* Table */}
      <div className="bg-[#FFFFFD] border border-[#E4E3E1] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#E4E3E1] bg-[#F9F8F6] text-[#6B6B66] uppercase text-[10px] tracking-wider">
                <th className="py-3.5 px-5">Rasm</th>
                <th className="py-3.5 px-5">Nomi</th>
                <th className="py-3.5 px-5">Toifa</th>
                <th className="py-3.5 px-5">Narxi</th>
                <th className="py-3.5 px-5">O‘lchamlar</th>
                <th className="py-3.5 px-5 text-right">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E3E1]">
              {products.map((prod) => (
                <tr key={prod.id} className="hover:bg-[#FAFAFA] transition-colors">
                  <td className="py-3 px-5">
                    <img
                      src={prod.images[0]}
                      alt={prod.title}
                      className="w-10 h-13 object-cover bg-[#EDEEE9]"
                    />
                  </td>
                  <td className="py-3 px-5 font-medium text-[#0D1216]">
                    <div>{prod.title}</div>
                    <span className="text-[11px] text-[#A1A1AA] font-mono">
                      /{prod.slug}
                    </span>
                  </td>
                  <td className="py-3 px-5 text-[#6B6B66]">
                    {prod.categoryName}
                  </td>
                  <td className="py-3 px-5 font-semibold text-[#0D1216] tabular-nums">
                    {formatPrice(prod.price)}
                  </td>
                  <td className="py-3 px-5 text-[#6B6B66]">
                    <div className="flex gap-1 flex-wrap">
                      {prod.availableSizes.map((s) => (
                        <span
                          key={s}
                          className="bg-[#EDEEE9] text-[#0D1216] text-[10px] px-1.5 py-0.5 rounded font-mono"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3 px-5 text-right space-x-2">
                    <button
                      type="button"
                      onClick={() => openEditModal(prod)}
                      className="inline-flex p-1.5 text-[#6B6B66] hover:text-[#0D1216] transition-colors cursor-pointer"
                      title="Tahrirlash"
                    >
                      <Edit3 size={15} />
                    </button>
                    <Link
                      href={`/product/${prod.slug}`}
                      target="_blank"
                      className="inline-flex p-1.5 text-[#6B6B66] hover:text-[#0D1216] transition-colors"
                      title="Do‘konda ko‘rish"
                    >
                      <ExternalLink size={15} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm(`"${prod.title}" mahsulotini o‘chirishga ishonchingiz komilmi?`)) {
                          deleteProduct(prod.id);
                        }
                      }}
                      className="inline-flex p-1.5 text-[#6B6B66] hover:text-[#B42318] transition-colors cursor-pointer"
                      title="O‘chirish"
                    >
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* EDIT PRODUCT MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setEditingProduct(null)}
          />

          <div className="relative bg-[#FFFFFD] w-full max-w-lg p-6 sm:p-8 border border-[#E4E3E1] shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-[#E4E3E1] mb-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0D1216]">
                Mahsulotni Tahrirlash
              </h2>
              <button
                onClick={() => setEditingProduct(null)}
                className="p-1 text-[#6B6B66] hover:text-[#0D1216] rounded-full"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleUpdateProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
                  Mahsulot nomi *
                </label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#CFCDC8] bg-white text-xs outline-none focus:border-[#0D1216]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
                    Kategoriya
                  </label>
                  <select
                    value={editCategoryId}
                    onChange={(e) => setEditCategoryId(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl border border-[#CFCDC8] bg-white text-xs outline-none focus:border-[#0D1216]"
                  >
                    <option value="jackets">Jackets (Kurtkalar)</option>
                    <option value="coats">Outerwear (Palto)</option>
                    <option value="trousers">Trousers (Shimlar)</option>
                    <option value="knitwear">Knitwear (Trikotaj)</option>
                    <option value="shirts">Shirts (Ko‘ylaklar)</option>
                    <option value="t-shirts">T-Shirts (Futbolkalar)</option>
                    <option value="footwear">Footwear (Poyabzal)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
                    Narxi (so‘mda) *
                  </label>
                  <input
                    type="number"
                    required
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#CFCDC8] bg-white text-xs outline-none focus:border-[#0D1216]"
                  />
                </div>
              </div>

              {/* Edit Image Upload */}
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
                  Rasm
                </label>
                <input
                  type="file"
                  ref={editFileInputRef}
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, true)}
                  className="hidden"
                />
                <div className="flex items-center gap-3">
                  {editImageUrl && (
                    <img
                      src={editImageUrl}
                      alt=""
                      className="w-12 h-16 object-cover rounded border border-[#E4E3E1]"
                    />
                  )}
                  <button
                    type="button"
                    disabled={isEditUploading}
                    onClick={() => editFileInputRef.current?.click()}
                    className="px-3.5 py-2 border border-[#CFCDC8] rounded-xl text-xs font-medium hover:border-[#0D1216] transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    {isEditUploading ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <Upload size={14} />
                    )}
                    <span>Yangi rasm yuklash</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
                  Tavsif
                </label>
                <textarea
                  rows={3}
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full p-3 rounded-xl border border-[#CFCDC8] bg-white text-xs outline-none focus:border-[#0D1216] resize-none"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-[#E4E3E1]">
                <PillButton
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={() => setEditingProduct(null)}
                >
                  Bekor qilish
                </PillButton>
                <PillButton type="submit" variant="primary" size="md">
                  O‘zgarishlarni saqlash
                </PillButton>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE PRODUCT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setIsModalOpen(false)}
          />

          <div className="relative bg-[#FFFFFD] w-full max-w-lg p-6 sm:p-8 border border-[#E4E3E1] shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-[#E4E3E1] mb-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0D1216]">
                Yangi Mahsulot Qo‘shish
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-[#6B6B66] hover:text-[#0D1216] rounded-full"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
                  Mahsulot nomi *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Wool Trench Coat"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#CFCDC8] bg-white text-xs outline-none focus:border-[#0D1216]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
                    Kategoriya
                  </label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl border border-[#CFCDC8] bg-white text-xs outline-none focus:border-[#0D1216]"
                  >
                    <option value="jackets">Jackets (Kurtkalar)</option>
                    <option value="coats">Outerwear (Palto)</option>
                    <option value="trousers">Trousers (Shimlar)</option>
                    <option value="knitwear">Knitwear (Trikotaj)</option>
                    <option value="shirts">Shirts (Ko‘ylaklar)</option>
                    <option value="t-shirts">T-Shirts (Futbolkalar)</option>
                    <option value="footwear">Footwear (Poyabzal)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
                    Narxi (so‘mda) *
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="1200000"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#CFCDC8] bg-white text-xs outline-none focus:border-[#0D1216]"
                  />
                </div>
              </div>

              {/* Image Upload Area */}
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
                  Kiyim rasmi (Kompyuterdan yuklash yoki URL)
                </label>
                
                <div className="border-2 border-dashed border-[#CFCDC8] rounded-xl p-4 text-center hover:border-[#0D1216] transition-colors bg-[#FAFAFA]">
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, false)}
                    className="hidden"
                  />
                  
                  {imageUrl ? (
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={imageUrl}
                          alt="Preview"
                          className="w-12 h-16 object-cover rounded border border-[#E4E3E1]"
                        />
                        <div className="text-left text-xs">
                          <span className="font-semibold text-emerald-600 flex items-center gap-1">
                            <Check size={14} /> Rasm tayyor
                          </span>
                          <span className="text-[10px] text-[#A1A1AA] line-clamp-1 max-w-[200px]">
                            {imageUrl}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="text-xs font-medium text-[#0D1216] underline cursor-pointer"
                      >
                        Boshqa rasm tanlash
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={isUploading}
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full py-3 flex flex-col items-center justify-center cursor-pointer"
                    >
                      {isUploading ? (
                        <div className="flex items-center gap-2 text-xs font-medium text-[#6B6B66]">
                          <Loader2 size={18} className="animate-spin text-[#0D1216]" />
                          <span>Rasm serverga yuklanmoqda...</span>
                        </div>
                      ) : (
                        <>
                          <Upload size={20} className="text-[#6B6B66] mb-1.5" />
                          <span className="text-xs font-semibold text-[#0D1216]">
                            Kompyuter yoki telefondan rasm yuklash
                          </span>
                          <span className="text-[10px] text-[#A1A1AA] mt-0.5">
                            JPG, PNG yoki WEBP (maks. 10MB)
                          </span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                <div className="mt-2">
                  <input
                    type="url"
                    placeholder="yoki internetdagi rasm linkini (URL) kiriting..."
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg border border-[#CFCDC8] bg-white text-[11px] outline-none focus:border-[#0D1216]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
                    O‘lchamlar
                  </label>
                  <input
                    type="text"
                    placeholder="S, M, L, XL"
                    value={sizes}
                    onChange={(e) => setSizes(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#CFCDC8] bg-white text-xs outline-none focus:border-[#0D1216]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
                    Ranglar
                  </label>
                  <input
                    type="text"
                    placeholder="Black, Brown"
                    value={colors}
                    onChange={(e) => setColors(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#CFCDC8] bg-white text-xs outline-none focus:border-[#0D1216]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
                    Qoldiq (har o‘lcham)
                  </label>
                  <input
                    type="number"
                    placeholder="5"
                    value={stockPerSize}
                    onChange={(e) => setStockPerSize(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#CFCDC8] bg-white text-xs outline-none focus:border-[#0D1216]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
                  Tavsif
                </label>
                <textarea
                  rows={2}
                  placeholder="Kiyim matosi, bichimi va xususiyatlari..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-3 rounded-xl border border-[#CFCDC8] bg-white text-xs outline-none focus:border-[#0D1216] resize-none"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-[#E4E3E1]">
                <PillButton
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={() => setIsModalOpen(false)}
                >
                  Bekor qilish
                </PillButton>
                <PillButton type="submit" variant="primary" size="md">
                  Do‘konga qo‘shish
                </PillButton>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
