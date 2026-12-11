"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Package,
  FolderTree,
  SearchCode,
  UserCog,
  ClipboardList,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Upload,
  CheckCircle2,
  ExternalLink,
  Save,
  X,
  Globe,
} from "lucide-react";
import type {
  CategoryRow,
  PageSeoRow,
  ProductRow,
  SiteSettingsRow,
} from "@/lib/data";

interface AdminUser {
  id: number;
  username: string;
  full_name: string;
  email: string;
  role: string;
  avatar_url: string;
  bio: string;
}

interface TrialRow {
  id: number;
  parent_name: string;
  student_name: string;
  student_age: string;
  course: string;
  email: string;
  whatsapp: string;
  timezone: string;
  preferred_tutor: string;
  notes: string;
  created_at: string;
}

interface OrderRow {
  id: number;
  customer_name: string;
  email: string;
  phone: string;
  shipping_address: string;
  city_country: string;
  items_json: Array<{ title: string; qty: number; price: number }>;
  total_amount: string;
  status: string;
  created_at: string;
}

type TabKey = "products" | "categories" | "seo" | "profile" | "activity";

const PRESET_IMAGES = [
  { label: "15-Line Hifz Quran", url: "/images/product-hifz-quran.svg" },
  { label: "Tajweed Quran Pak", url: "/images/product-tajweed-quran.svg" },
  { label: "Translation Quran", url: "/images/product-translation-quran.svg" },
  { label: "Sahih Al-Bukhari", url: "/images/product-sahih-bukhari.jpg" },
  { label: "Sahih Muslim", url: "/images/product-sahih-muslim.jpg" },
  { label: "Riyad-us-Saliheen", url: "/images/product-riyad-saliheen.jpg" },
  { label: "Noorani Qaida Bundle", url: "/images/product-noorani-qaida.svg" },
];

export default function DashboardClient({
  initialUser,
  initialSettings,
  initialProducts,
  initialCategories,
  initialSeoPages,
  initialTrials,
  initialOrders,
}: {
  initialUser: AdminUser;
  initialSettings: SiteSettingsRow;
  initialProducts: ProductRow[];
  initialCategories: CategoryRow[];
  initialSeoPages: PageSeoRow[];
  initialTrials: TrialRow[];
  initialOrders: OrderRow[];
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>("products");
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(
    null
  );

  // State collections
  const [products, setProducts] = useState<ProductRow[]>(initialProducts);
  const [categories, setCategories] =
    useState<CategoryRow[]>(initialCategories);
  const [seoPages, setSeoPages] = useState<PageSeoRow[]>(initialSeoPages);
  const [user, setUser] = useState<AdminUser>(initialUser);
  const [settings, setSettings] = useState<SiteSettingsRow>(initialSettings);

  // Product Form State
  const emptyProduct = {
    id: 0,
    category_id: initialCategories[0]?.id
      ? String(initialCategories[0].id)
      : "",
    title: "",
    slug: "",
    price: "",
    compare_price: "",
    image_url: "/images/product-hifz-quran.svg",
    short_description: "",
    description: "",
    badge: "",
    stock_status: "in_stock",
    is_featured: true,
    meta_title: "",
    meta_description: "",
    meta_keywords: "",
  };
  const [productFormOpen, setProductFormOpen] = useState(false);
  const [productForm, setProductForm] = useState(emptyProduct);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [savingProduct, setSavingProduct] = useState(false);

  // Category Form State
  const [catEditingId, setCatEditingId] = useState<number | null>(null);
  const [catForm, setCatForm] = useState({
    name: "",
    slug: "",
    description: "",
    image_url: "",
    sort_order: "0",
  });
  const [savingCategory, setSavingCategory] = useState(false);

  // Page SEO Selected State
  const [selectedSeoKey, setSelectedSeoKey] = useState(
    initialSeoPages[0]?.page_key || "home"
  );
  const selectedSeo =
    seoPages.find((p) => p.page_key === selectedSeoKey) ?? seoPages[0];
  const [savingSeo, setSavingSeo] = useState(false);

  // Profile & Password State
  const [passwordForm, setPasswordForm] = useState({
    current_password: "",
    new_password: "",
  });
  const [savingProfile, setSavingProfile] = useState(false);

  function notify(type: "ok" | "err", msg: string) {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 4000);
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  async function handleImageUpload(file: File) {
    setUploadingImage(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Image upload failed.");
      } else {
        setProductForm((prev) => ({ ...prev, image_url: data.url }));
        notify("ok", "Image uploaded successfully.");
      }
    } catch {
      notify("err", "Upload failed.");
    } finally {
      setUploadingImage(false);
    }
  }

  function openNewProduct() {
    setProductForm({
      ...emptyProduct,
      category_id: categories[0]?.id ? String(categories[0].id) : "",
    });
    setProductFormOpen(true);
  }

  function openEditProduct(p: ProductRow) {
    setProductForm({
      id: p.id,
      category_id: p.category_id ? String(p.category_id) : "",
      title: p.title,
      slug: p.slug,
      price: String(p.price),
      compare_price: p.compare_price ? String(p.compare_price) : "",
      image_url: p.image_url,
      short_description: p.short_description,
      description: p.description,
      badge: p.badge || "",
      stock_status: p.stock_status || "in_stock",
      is_featured: Boolean(p.is_featured),
      meta_title: p.meta_title || "",
      meta_description: p.meta_description || "",
      meta_keywords: p.meta_keywords || "",
    });
    setProductFormOpen(true);
  }

  async function refreshProducts() {
    const res = await fetch("/api/products");
    const data = await res.json();
    if (res.ok && data.products) setProducts(data.products);
  }

  async function refreshCategories() {
    const res = await fetch("/api/categories");
    const data = await res.json();
    if (res.ok && data.categories) setCategories(data.categories);
  }

  async function saveProduct(e: React.FormEvent) {
    e.preventDefault();
    setSavingProduct(true);
    try {
      const isEdit = productForm.id > 0;
      const endpoint = isEdit
        ? `/api/products/${productForm.id}`
        : "/api/products";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...productForm,
          category_id: productForm.category_id
            ? Number(productForm.category_id)
            : null,
          price: Number(productForm.price),
          compare_price: productForm.compare_price
            ? Number(productForm.compare_price)
            : null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Failed to save product.");
      } else {
        await Promise.all([refreshProducts(), refreshCategories()]);
        setProductFormOpen(false);
        notify("ok", isEdit ? "Product updated!" : "New product added!");
      }
    } catch {
      notify("err", "Network error saving product.");
    } finally {
      setSavingProduct(false);
    }
  }

  async function deleteProduct(id: number) {
    if (!confirm("Delete this product permanently?")) return;
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      await Promise.all([refreshProducts(), refreshCategories()]);
      notify("ok", "Product deleted.");
    } else {
      notify("err", "Failed to delete product.");
    }
  }

  async function saveCategory(e: React.FormEvent) {
    e.preventDefault();
    setSavingCategory(true);
    try {
      const isEdit = catEditingId !== null;
      const res = await fetch(
        isEdit ? `/api/categories/${catEditingId}` : "/api/categories",
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...catForm,
            sort_order: Number(catForm.sort_order || 0),
          }),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Failed to save category.");
      } else {
        await Promise.all([refreshCategories(), refreshProducts()]);
        setCatEditingId(null);
        setCatForm({
          name: "",
          slug: "",
          description: "",
          image_url: "",
          sort_order: "0",
        });
        notify("ok", isEdit ? "Category updated!" : "Category created!");
      }
    } catch {
      notify("err", "Network error saving category.");
    } finally {
      setSavingCategory(false);
    }
  }

  async function deleteCategory(id: number) {
    if (!confirm("Delete this category? Products inside will stay uncategorized."))
      return;
    const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
    if (res.ok) {
      await Promise.all([refreshCategories(), refreshProducts()]);
      notify("ok", "Category deleted.");
    } else {
      notify("err", "Could not delete category.");
    }
  }

  function updateSelectedSeoField(field: keyof PageSeoRow, val: string | boolean) {
    setSeoPages((prev) =>
      prev.map((p) =>
        p.page_key === selectedSeoKey ? { ...p, [field]: val } : p
      )
    );
  }

  async function savePageSeo(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedSeo) return;
    setSavingSeo(true);
    try {
      const res = await fetch("/api/seo", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(selectedSeo),
      });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Failed to update page SEO.");
      } else {
        notify("ok", `SEO updated for ${selectedSeo.page_name}!`);
      }
    } catch {
      notify("err", "Network error saving SEO.");
    } finally {
      setSavingSeo(false);
    }
  }

  async function saveProfileAndSettings(e: React.FormEvent) {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: user.username,
          full_name: user.full_name,
          email: user.email,
          avatar_url: user.avatar_url,
          bio: user.bio,
          current_password: passwordForm.current_password || undefined,
          new_password: passwordForm.new_password || undefined,
          settings,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Failed to update profile settings.");
      } else {
        if (data.user) setUser(data.user);
        if (data.settings) setSettings(data.settings);
        setPasswordForm({ current_password: "", new_password: "" });
        notify("ok", "Profile and Academy settings saved!");
      }
    } catch {
      notify("err", "Network error updating profile.");
    } finally {
      setSavingProfile(false);
    }
  }

  return (
    <div className="min-h-screen bg-emerald-50/30 flex flex-col">
      {/* Top Admin Header */}
      <header className="bg-emerald-950 text-white border-b border-emerald-800 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4 py-3">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.jpg"
              alt="Logo"
              className="w-10 h-10 rounded-full object-cover border border-amber-400 bg-white"
            />
            <div>
              <h1 className="text-base sm:text-lg font-extrabold leading-tight">
                {settings.academy_name} — Admin
              </h1>
              <p className="text-xs text-emerald-300">
                Signed in as <strong>{user.username}</strong> ({user.full_name})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/products"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold bg-emerald-900 hover:bg-emerald-800 border border-emerald-700 px-3.5 py-2 rounded-xl"
            >
              <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
              <span>View Store</span>
            </Link>
            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold bg-emerald-900 hover:bg-emerald-800 border border-emerald-700 px-3.5 py-2 rounded-xl"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-300" />
              <span>View Site</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 text-xs font-bold bg-red-600/90 hover:bg-red-700 text-white px-3.5 py-2 rounded-xl cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50">
          <div
            className={`px-5 py-3 rounded-2xl shadow-xl border text-sm font-bold flex items-center gap-2 ${
              toast.type === "ok"
                ? "bg-emerald-900 text-white border-emerald-700"
                : "bg-red-600 text-white border-red-500"
            }`}
          >
            <CheckCircle2 className="w-4 h-4 text-amber-300" />
            <span>{toast.msg}</span>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-emerald-100 rounded-2xl p-5 shadow-xs">
            <p className="text-xs font-bold uppercase text-slate-500">
              Total Products
            </p>
            <p className="text-3xl font-extrabold text-emerald-950 mt-1">
              {products.length}
            </p>
          </div>
          <div className="bg-white border border-emerald-100 rounded-2xl p-5 shadow-xs">
            <p className="text-xs font-bold uppercase text-slate-500">
              Categories
            </p>
            <p className="text-3xl font-extrabold text-emerald-950 mt-1">
              {categories.length}
            </p>
          </div>
          <div className="bg-white border border-emerald-100 rounded-2xl p-5 shadow-xs">
            <p className="text-xs font-bold uppercase text-slate-500">
              SEO Managed Pages
            </p>
            <p className="text-3xl font-extrabold text-emerald-950 mt-1">
              {seoPages.length}
            </p>
          </div>
          <div className="bg-white border border-emerald-100 rounded-2xl p-5 shadow-xs">
            <p className="text-xs font-bold uppercase text-slate-500">
              Trials &amp; Book Orders
            </p>
            <p className="text-3xl font-extrabold text-emerald-950 mt-1">
              {initialTrials.length + initialOrders.length}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white border border-emerald-100 rounded-2xl p-2 flex flex-wrap gap-2 shadow-xs">
          {[
            { key: "products", label: "Products", icon: Package },
            { key: "categories", label: "Categories", icon: FolderTree },
            { key: "seo", label: "Pages SEO", icon: SearchCode },
            { key: "profile", label: "Profile Settings", icon: UserCog },
            { key: "activity", label: "Trials & Orders", icon: ClipboardList },
          ].map((t) => {
            const active = activeTab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setActiveTab(t.key as TabKey)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                  active
                    ? "bg-emerald-700 text-white shadow-sm"
                    : "text-slate-700 hover:bg-emerald-50 hover:text-emerald-900"
                }`}
              >
                <t.icon className="w-4 h-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: PRODUCTS */}
        {activeTab === "products" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-emerald-100 rounded-2xl p-6">
              <div>
                <h2 className="text-xl font-extrabold text-emerald-950">
                  Manage Quran Pak &amp; Hadith Products
                </h2>
                <p className="text-sm text-slate-600">
                  Add, edit, upload images, set prices, descriptions, and
                  product-level SEO metadata.
                </p>
              </div>
              <button
                type="button"
                onClick={openNewProduct}
                className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-5 py-3 rounded-xl text-sm shadow-sm cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Product</span>
              </button>
            </div>

            {productFormOpen && (
              <form
                onSubmit={saveProduct}
                className="bg-white border-2 border-emerald-600/30 rounded-3xl p-6 sm:p-8 shadow-lg space-y-6"
              >
                <div className="flex items-center justify-between border-b border-emerald-100 pb-4">
                  <h3 className="text-lg font-extrabold text-emerald-950">
                    {productForm.id > 0 ? "Edit Product" : "Add New Product"}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setProductFormOpen(false)}
                    className="p-2 rounded-lg hover:bg-emerald-50 text-slate-500"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Image Uploader */}
                  <div className="lg:col-span-4 space-y-3">
                    <label className="block text-xs font-bold uppercase text-slate-700">
                      Product Image *
                    </label>
                    <div className="aspect-square rounded-2xl border border-emerald-200 bg-emerald-50/40 flex items-center justify-center p-4 overflow-hidden">
                      {productForm.image_url ? (
                        <img
                          src={productForm.image_url}
                          alt="Preview"
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <span className="text-xs text-slate-400">
                          No image selected
                        </span>
                      )}
                    </div>

                    <label className="flex items-center justify-center gap-2 w-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 font-bold py-2.5 rounded-xl text-xs cursor-pointer">
                      <Upload className="w-4 h-4" />
                      <span>
                        {uploadingImage
                          ? "Uploading..."
                          : "Upload Image From Computer"}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) handleImageUpload(f);
                        }}
                      />
                    </label>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        Or Paste Image URL / Path:
                      </label>
                      <input
                        type="text"
                        required
                        value={productForm.image_url}
                        onChange={(e) =>
                          setProductForm({
                            ...productForm,
                            image_url: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-emerald-200 px-3 py-2 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        Quick Gallery Presets:
                      </label>
                      <select
                        value=""
                        onChange={(e) => {
                          if (e.target.value) {
                            setProductForm({
                              ...productForm,
                              image_url: e.target.value,
                            });
                          }
                        }}
                        className="w-full rounded-xl border border-emerald-200 px-3 py-2 text-xs bg-white"
                      >
                        <option value="">Choose built-in book artwork...</option>
                        {PRESET_IMAGES.map((img) => (
                          <option key={img.url} value={img.url}>
                            {img.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Main Details & SEO */}
                  <div className="lg:col-span-8 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                          Product Title *
                        </label>
                        <input
                          type="text"
                          required
                          value={productForm.title}
                          onChange={(e) =>
                            setProductForm({
                              ...productForm,
                              title: e.target.value,
                            })
                          }
                          placeholder="e.g. 15-Line Hifz Quran Pak"
                          className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                          Category
                        </label>
                        <select
                          value={productForm.category_id}
                          onChange={(e) =>
                            setProductForm({
                              ...productForm,
                              category_id: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm bg-white"
                        >
                          <option value="">Uncategorized</option>
                          {categories.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                          Price (Rs. PKR) *
                        </label>
                        <input
                          type="number"
                          step="1"
                          min="0"
                          required
                          value={productForm.price}
                          onChange={(e) =>
                            setProductForm({
                              ...productForm,
                              price: e.target.value,
                            })
                          }
                          placeholder="1850"
                          className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                          Compare Price (Rs.)
                        </label>
                        <input
                          type="number"
                          step="1"
                          min="0"
                          value={productForm.compare_price}
                          onChange={(e) =>
                            setProductForm({
                              ...productForm,
                              compare_price: e.target.value,
                            })
                          }
                          placeholder="2400"
                          className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                          Badge Label
                        </label>
                        <input
                          type="text"
                          value={productForm.badge}
                          onChange={(e) =>
                            setProductForm({
                              ...productForm,
                              badge: e.target.value,
                            })
                          }
                          placeholder="Bestseller"
                          className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                          Stock Status
                        </label>
                        <select
                          value={productForm.stock_status}
                          onChange={(e) =>
                            setProductForm({
                              ...productForm,
                              stock_status: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm bg-white"
                        >
                          <option value="in_stock">In Stock</option>
                          <option value="out_of_stock">Out of Stock</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                          URL Slug (Optional)
                        </label>
                        <input
                          type="text"
                          value={productForm.slug}
                          onChange={(e) =>
                            setProductForm({
                              ...productForm,
                              slug: e.target.value,
                            })
                          }
                          placeholder="auto-generated-from-title"
                          className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                        />
                      </div>
                      <div className="flex items-end pb-2">
                        <label className="inline-flex items-center gap-2 text-sm font-bold text-emerald-950 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={productForm.is_featured}
                            onChange={(e) =>
                              setProductForm({
                                ...productForm,
                                is_featured: e.target.checked,
                              })
                            }
                            className="w-4 h-4 accent-emerald-700"
                          />
                          <span>Feature this product on Home page</span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                        Short Description
                      </label>
                      <input
                        type="text"
                        value={productForm.short_description}
                        onChange={(e) =>
                          setProductForm({
                            ...productForm,
                            short_description: e.target.value,
                          })
                        }
                        placeholder="1-2 sentence summary shown on product cards"
                        className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                        Full Product Description
                      </label>
                      <textarea
                        rows={4}
                        value={productForm.description}
                        onChange={(e) =>
                          setProductForm({
                            ...productForm,
                            description: e.target.value,
                          })
                        }
                        placeholder="Detailed book dimensions, script type, binding, and learning benefits..."
                        className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                      />
                    </div>

                    {/* Product SEO Section */}
                    <div className="bg-emerald-50/60 border border-emerald-200 rounded-2xl p-4 space-y-3">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                        Product SEO Metadata
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">
                            Meta Title ({productForm.meta_title.length}/60)
                          </label>
                          <input
                            type="text"
                            value={productForm.meta_title}
                            onChange={(e) =>
                              setProductForm({
                                ...productForm,
                                meta_title: e.target.value,
                              })
                            }
                            placeholder="SEO Meta Title"
                            className="w-full rounded-xl border border-emerald-200 bg-white px-3 py-2 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">
                            Meta Keywords (comma separated)
                          </label>
                          <input
                            type="text"
                            value={productForm.meta_keywords}
                            onChange={(e) =>
                              setProductForm({
                                ...productForm,
                                meta_keywords: e.target.value,
                              })
                            }
                            placeholder="hifz quran pak, hadith books, buy quran"
                            className="w-full rounded-xl border border-emerald-200 bg-white px-3 py-2 text-xs"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Meta Description ({productForm.meta_description.length}
                          /160)
                        </label>
                        <textarea
                          rows={2}
                          value={productForm.meta_description}
                          onChange={(e) =>
                            setProductForm({
                              ...productForm,
                              meta_description: e.target.value,
                            })
                          }
                          placeholder="Search engine description for this product page..."
                          className="w-full rounded-xl border border-emerald-200 bg-white px-3 py-2 text-xs"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setProductFormOpen(false)}
                        className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-700"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={savingProduct}
                        className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-6 py-2.5 rounded-xl text-sm cursor-pointer"
                      >
                        <Save className="w-4 h-4" />
                        <span>
                          {savingProduct ? "Saving..." : "Save Product"}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            )}

            {/* Products List */}
            <div className="bg-white border border-emerald-100 rounded-3xl overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-emerald-50/70 border-b border-emerald-100 text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                      <th className="py-3.5 px-5">Book / Product</th>
                      <th className="py-3.5 px-4">Category</th>
                      <th className="py-3.5 px-4">Price</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4">SEO Meta</th>
                      <th className="py-3.5 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-emerald-100 text-sm">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-emerald-50/30">
                        <td className="py-3.5 px-5">
                          <div className="flex items-center gap-3">
                            <img
                              src={p.image_url}
                              alt={p.title}
                              className="w-12 h-12 rounded-xl object-contain bg-white border border-emerald-100 p-1 shrink-0"
                            />
                            <div>
                              <p className="font-bold text-emerald-950">
                                {p.title}
                              </p>
                              <p className="text-xs text-slate-500">
                                /products/{p.slug}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 font-medium">
                          {p.category_name || "—"}
                        </td>
                        <td className="py-3.5 px-4 font-extrabold text-emerald-800">
                          Rs. {Math.round(Number(p.price)).toLocaleString("en-US")}
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                              p.stock_status === "out_of_stock"
                                ? "bg-red-50 text-red-700"
                                : "bg-emerald-50 text-emerald-700"
                            }`}
                          >
                            {p.stock_status === "out_of_stock"
                              ? "Out of Stock"
                              : "In Stock"}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-slate-600 max-w-xs truncate">
                          {p.meta_title || "Default"}
                        </td>
                        <td className="py-3.5 px-5 text-right space-x-2 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => openEditProduct(p)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteProduct(p.id)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-red-700 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CATEGORIES */}
        {activeTab === "categories" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={saveCategory}
              className="lg:col-span-5 bg-white border border-emerald-100 rounded-3xl p-6 space-y-4 shadow-xs"
            >
              <h2 className="text-lg font-extrabold text-emerald-950">
                {catEditingId ? "Edit Category" : "Add New Category"}
              </h2>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Category Name *
                </label>
                <input
                  type="text"
                  required
                  value={catForm.name}
                  onChange={(e) =>
                    setCatForm({ ...catForm, name: e.target.value })
                  }
                  placeholder="e.g. Tafseer Books"
                  className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Slug (Optional)
                  </label>
                  <input
                    type="text"
                    value={catForm.slug}
                    onChange={(e) =>
                      setCatForm({ ...catForm, slug: e.target.value })
                    }
                    placeholder="tafseer-books"
                    className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Sort Order
                  </label>
                  <input
                    type="number"
                    value={catForm.sort_order}
                    onChange={(e) =>
                      setCatForm({ ...catForm, sort_order: e.target.value })
                    }
                    className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={catForm.description}
                  onChange={(e) =>
                    setCatForm({ ...catForm, description: e.target.value })
                  }
                  placeholder="Describe books included in this category..."
                  className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={savingCategory}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2.5 rounded-xl text-sm cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>
                    {savingCategory
                      ? "Saving..."
                      : catEditingId
                      ? "Update Category"
                      : "Create Category"}
                  </span>
                </button>
                {catEditingId && (
                  <button
                    type="button"
                    onClick={() => {
                      setCatEditingId(null);
                      setCatForm({
                        name: "",
                        slug: "",
                        description: "",
                        image_url: "",
                        sort_order: "0",
                      });
                    }}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-bold"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-7 bg-white border border-emerald-100 rounded-3xl p-6 space-y-4 shadow-xs">
              <h2 className="text-lg font-extrabold text-emerald-950">
                Existing Book Categories ({categories.length})
              </h2>
              <div className="space-y-3">
                {categories.map((c) => (
                  <div
                    key={c.id}
                    className="border border-emerald-100 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-emerald-50/20"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-extrabold text-emerald-950">
                          {c.name}
                        </h3>
                        <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                          {c.product_count ?? 0} books
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">Slug: {c.slug}</p>
                      {c.description && (
                        <p className="text-xs text-slate-600">{c.description}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setCatEditingId(c.id);
                          setCatForm({
                            name: c.name,
                            slug: c.slug,
                            description: c.description || "",
                            image_url: c.image_url || "",
                            sort_order: String(c.sort_order ?? 0),
                          });
                        }}
                        className="text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCategory(c.id)}
                        className="text-xs font-bold text-red-700 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PAGES SEO */}
        {activeTab === "seo" && selectedSeo && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 bg-white border border-emerald-100 rounded-3xl p-5 space-y-2 shadow-xs">
              <h2 className="text-base font-extrabold text-emerald-950 px-2 pb-2 border-b border-emerald-100">
                Select Website Page
              </h2>
              {seoPages.map((p) => (
                <button
                  key={p.page_key}
                  type="button"
                  onClick={() => setSelectedSeoKey(p.page_key)}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all cursor-pointer flex items-center justify-between ${
                    selectedSeoKey === p.page_key
                      ? "bg-emerald-700 text-white"
                      : "hover:bg-emerald-50 text-slate-700"
                  }`}
                >
                  <div>
                    <p className="text-sm font-bold">{p.page_name}</p>
                    <p
                      className={`text-xs ${
                        selectedSeoKey === p.page_key
                          ? "text-emerald-200"
                          : "text-slate-500"
                      }`}
                    >
                      {p.route_path}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            <form
              onSubmit={savePageSeo}
              className="lg:col-span-8 bg-white border border-emerald-100 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xs"
            >
              <div className="flex items-center justify-between border-b border-emerald-100 pb-4">
                <div>
                  <h2 className="text-xl font-extrabold text-emerald-950">
                    SEO Settings: {selectedSeo.page_name}
                  </h2>
                  <p className="text-xs text-emerald-700 font-semibold">
                    Live Route: {selectedSeo.route_path}
                  </p>
                </div>
                <Link
                  href={selectedSeo.route_path}
                  target="_blank"
                  className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:underline"
                >
                  <span>Open Page</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Google Search Preview */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Google Search Snippet Preview
                </p>
                <p className="text-xs text-emerald-800">
                  https://noorquranacademy.com{selectedSeo.route_path}
                </p>
                <p className="text-base font-bold text-blue-700 leading-snug">
                  {selectedSeo.meta_title || "Meta Title"}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {selectedSeo.meta_description || "Meta Description"}
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Meta Title ({selectedSeo.meta_title.length} chars — ideal
                  50–60) *
                </label>
                <input
                  type="text"
                  required
                  value={selectedSeo.meta_title}
                  onChange={(e) =>
                    updateSelectedSeoField("meta_title", e.target.value)
                  }
                  className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Meta Description ({selectedSeo.meta_description.length} chars
                  — ideal 140–160) *
                </label>
                <textarea
                  rows={3}
                  required
                  value={selectedSeo.meta_description}
                  onChange={(e) =>
                    updateSelectedSeoField("meta_description", e.target.value)
                  }
                  className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Meta Keywords (comma separated)
                </label>
                <input
                  type="text"
                  value={selectedSeo.meta_keywords}
                  onChange={(e) =>
                    updateSelectedSeoField("meta_keywords", e.target.value)
                  }
                  className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Open Graph (Social) Title
                  </label>
                  <input
                    type="text"
                    value={selectedSeo.og_title}
                    onChange={(e) =>
                      updateSelectedSeoField("og_title", e.target.value)
                    }
                    className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Canonical URL (Optional)
                  </label>
                  <input
                    type="text"
                    value={selectedSeo.canonical_url}
                    onChange={(e) =>
                      updateSelectedSeoField("canonical_url", e.target.value)
                    }
                    placeholder="https://noorquranacademy.com/..."
                    className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Open Graph Description
                </label>
                <textarea
                  rows={2}
                  value={selectedSeo.og_description}
                  onChange={(e) =>
                    updateSelectedSeoField("og_description", e.target.value)
                  }
                  className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="inline-flex items-center gap-2 text-sm font-bold text-emerald-950 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedSeo.robots_index}
                    onChange={(e) =>
                      updateSelectedSeoField("robots_index", e.target.checked)
                    }
                    className="w-4 h-4 accent-emerald-700"
                  />
                  <span>Allow search engines to index this page</span>
                </label>

                <button
                  type="submit"
                  disabled={savingSeo}
                  className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-6 py-3 rounded-xl text-sm cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{savingSeo ? "Saving SEO..." : "Save Page SEO"}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 4: PROFILE SETTINGS */}
        {activeTab === "profile" && (
          <form
            onSubmit={saveProfileAndSettings}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            <div className="lg:col-span-6 bg-white border border-emerald-100 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xs">
              <h2 className="text-xl font-extrabold text-emerald-950 border-b border-emerald-100 pb-3">
                Admin Profile &amp; Login Credentials
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={user.full_name}
                    onChange={(e) =>
                      setUser({ ...user, full_name: e.target.value })
                    }
                    className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Login Username
                  </label>
                  <input
                    type="text"
                    required
                    value={user.username}
                    onChange={(e) =>
                      setUser({ ...user, username: e.target.value })
                    }
                    className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Admin Email
                </label>
                <input
                  type="email"
                  required
                  value={user.email}
                  onChange={(e) => setUser({ ...user, email: e.target.value })}
                  className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Profile Bio
                </label>
                <textarea
                  rows={3}
                  value={user.bio}
                  onChange={(e) => setUser({ ...user, bio: e.target.value })}
                  className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 space-y-3">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                  Change Password (Optional)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="password"
                    placeholder="Current Password"
                    value={passwordForm.current_password}
                    onChange={(e) =>
                      setPasswordForm({
                        ...passwordForm,
                        current_password: e.target.value,
                      })
                    }
                    className="rounded-xl border border-emerald-200 bg-white px-3.5 py-2 text-sm"
                  />
                  <input
                    type="password"
                    placeholder="New Password"
                    value={passwordForm.new_password}
                    onChange={(e) =>
                      setPasswordForm({
                        ...passwordForm,
                        new_password: e.target.value,
                      })
                    }
                    className="rounded-xl border border-emerald-200 bg-white px-3.5 py-2 text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white border border-emerald-100 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xs">
              <h2 className="text-xl font-extrabold text-emerald-950 border-b border-emerald-100 pb-3">
                Academy Contact &amp; Site Settings
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Academy Name
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.academy_name}
                    onChange={(e) =>
                      setSettings({ ...settings, academy_name: e.target.value })
                    }
                    className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Trial Button Text
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.trial_cta_text}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        trial_cta_text: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Admissions Email
                  </label>
                  <input
                    type="email"
                    required
                    value={settings.email}
                    onChange={(e) =>
                      setSettings({ ...settings, email: e.target.value })
                    }
                    className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.phone}
                    onChange={(e) =>
                      setSettings({ ...settings, phone: e.target.value })
                    }
                    className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    WhatsApp Number
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.whatsapp}
                    onChange={(e) =>
                      setSettings({ ...settings, whatsapp: e.target.value })
                    }
                    className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Campus Location / Coverage
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.address}
                    onChange={(e) =>
                      setSettings({ ...settings, address: e.target.value })
                    }
                    className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Footer Description
                </label>
                <textarea
                  rows={3}
                  value={settings.footer_about}
                  onChange={(e) =>
                    setSettings({ ...settings, footer_about: e.target.value })
                  }
                  className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={savingProfile}
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3.5 rounded-xl text-sm cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>
                  {savingProfile
                    ? "Saving Settings..."
                    : "Save Profile & Academy Settings"}
                </span>
              </button>
            </div>
          </form>
        )}

        {/* TAB 5: TRIALS & ORDERS */}
        {activeTab === "activity" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-emerald-100 rounded-3xl p-6 space-y-4 shadow-xs">
              <h2 className="text-lg font-extrabold text-emerald-950">
                Free Trial Registrations ({initialTrials.length})
              </h2>
              {initialTrials.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No free trial registrations yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {initialTrials.map((t) => (
                    <div
                      key={t.id}
                      className="border border-emerald-100 rounded-2xl p-4 bg-emerald-50/30 space-y-1 text-sm"
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-extrabold text-emerald-950">
                          {t.student_name} (Age {t.student_age})
                        </p>
                        <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                          {t.course}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">
                        Parent: {t.parent_name} • {t.whatsapp} • {t.email}
                      </p>
                      <p className="text-xs text-emerald-800 font-medium">
                        Timezone: {t.timezone} • Tutor: {t.preferred_tutor}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white border border-emerald-100 rounded-3xl p-6 space-y-4 shadow-xs">
              <h2 className="text-lg font-extrabold text-emerald-950">
                Quran &amp; Hadith Book Orders ({initialOrders.length})
              </h2>
              {initialOrders.length === 0 ? (
                <p className="text-sm text-slate-500">No book orders yet.</p>
              ) : (
                <div className="space-y-3">
                  {initialOrders.map((o) => (
                    <div
                      key={o.id}
                      className="border border-emerald-100 rounded-2xl p-4 bg-emerald-50/30 space-y-1 text-sm"
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-extrabold text-emerald-950">
                          {o.customer_name}
                        </p>
                        <span className="text-sm font-extrabold text-emerald-800">
                          Rs. {Math.round(Number(o.total_amount)).toLocaleString("en-US")}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">
                        {o.phone} • {o.email}
                      </p>
                      <p className="text-xs text-slate-600">
                        {o.shipping_address}, {o.city_country}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
