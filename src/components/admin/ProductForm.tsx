"use client";
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { HiUpload, HiLink, HiTrash, HiPhotograph, HiX } from "react-icons/hi";
import { useAdmin } from "@/context/AdminContext";
import { categories } from "@/data/products";
import { sanitizeProduct } from "@/lib/sanitize";
import type { Product } from "@/data/products";

const MAX_IMAGES = 8;
const MAX_FILE_SIZE = 2 * 1024 * 1024;

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

interface Props {
  product?: Product;
}

export default function ProductForm({ product }: Props) {
  const { addProduct, updateProduct } = useAdmin();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [images, setImages] = useState<string[]>(product?.images ?? []);
  const [form, setForm] = useState({
    name: product?.name ?? "",
    description: product?.description ?? "",
    price: product?.price?.toString() ?? "",
    salePrice: product?.salePrice?.toString() ?? "",
    category: product?.category ?? "herramientas",
    stock: product?.stock?.toString() ?? "0",
    onSale: product?.onSale ?? false,
    featured: product?.featured ?? false,
  });

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const remaining = MAX_IMAGES - images.length;
    if (files.length > remaining) {
      toast.error(`Solo podés agregar ${remaining} imagen(es) más`);
      return;
    }
    for (const file of files) {
      if (file.size > MAX_FILE_SIZE) {
        toast.error(`${file.name} es muy pesada (máx 2MB)`);
        continue;
      }
      if (!file.type.startsWith("image/")) {
        toast.error(`${file.name} no es una imagen`);
        continue;
      }
      try {
        const b64 = await fileToBase64(file);
        setImages((prev) => [...prev, b64]);
      } catch {
        toast.error(`Error al leer ${file.name}`);
      }
    }
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleAddUrl = () => {
    const url = urlInput.trim();
    if (!url) return;
    if (images.length >= MAX_IMAGES) {
      toast.error(`Máximo ${MAX_IMAGES} imágenes`);
      return;
    }
    setImages((prev) => [...prev, url]);
    setUrlInput("");
  };

  const handleRemoveImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!form.name || !form.price) {
      toast.error("Nombre y precio son obligatorios");
      return;
    }
    if (images.length === 0) {
      toast.error("Agregá al menos una imagen");
      return;
    }

    setLoading(true);
    try {
      const raw = {
        name: form.name,
        description: form.description,
        price: parseFloat(form.price),
        salePrice: form.salePrice ? parseFloat(form.salePrice) : undefined,
        category: form.category,
        stock: parseInt(form.stock) || 0,
        images,
        onSale: form.onSale,
        featured: form.featured,
      };
      const data = sanitizeProduct(raw) as typeof raw;

      if (product) {
        await updateProduct(product.id, data);
        toast.success("Producto actualizado");
      } else {
        await addProduct(data);
        toast.success("Producto creado");
      }
      router.push("/admin/dashboard");
    } catch (e: any) {
      toast.error(e?.message || "Error al guardar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-white mb-6">
        {product ? "Editar Producto" : "Nuevo Producto"}
      </h2>

      <div className="space-y-5">
        <div>
          <label className="text-dark-300 text-sm block mb-1">Nombre del Producto *</label>
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 outline-none focus:border-primary-500 transition-colors"
          />
        </div>

        <div>
          <label className="text-dark-300 text-sm block mb-1">Descripción</label>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 outline-none focus:border-primary-500 transition-colors resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-dark-300 text-sm block mb-1">Precio *</label>
            <input
              type="number"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 outline-none focus:border-primary-500 transition-colors"
            />
          </div>
          <div>
            <label className="text-dark-300 text-sm block mb-1">Precio de Oferta</label>
            <input
              type="number"
              value={form.salePrice}
              onChange={(e) => setForm({ ...form, salePrice: e.target.value })}
              className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 outline-none focus:border-primary-500 transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-dark-300 text-sm block mb-1">Categoría</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white outline-none focus:border-primary-500 transition-colors"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-dark-300 text-sm block mb-1">Stock</label>
            <input
              type="number"
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: e.target.value })}
              className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 outline-none focus:border-primary-500 transition-colors"
            />
          </div>
        </div>

        {/* IMAGES SECTION */}
        <div>
          <label className="text-dark-300 text-sm block mb-3">Imágenes del Producto ({images.length}/{MAX_IMAGES})</label>

          <div className="grid grid-cols-4 gap-2 mb-3">
            {images.map((src, i) => (
              <div key={i} className="relative group aspect-square rounded-xl overflow-hidden bg-dark-800 border border-dark-700">
                <img
                  src={src}
                  alt={`Imagen ${i + 1}`}
                  className="w-full h-full object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none" }}
                />
                <button
                  onClick={() => handleRemoveImage(i)}
                  className="absolute top-1 right-1 w-6 h-6 bg-red-600/80 hover:bg-red-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <HiX className="w-3 h-3 text-white" />
                </button>
              </div>
            ))}
            {images.length === 0 && (
              <div className="col-span-4 flex items-center justify-center h-24 rounded-xl bg-dark-800/50 border border-dashed border-dark-600 text-dark-500 text-sm">
                <HiPhotograph className="w-5 h-5 mr-2" />
                Sin imágenes
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 px-4 py-3 bg-primary-600/20 hover:bg-primary-600/30 text-primary-400 rounded-xl flex items-center justify-center gap-2 text-sm transition-all border border-primary-500/20"
            >
              <HiUpload className="w-4 h-4" />
              Subir desde PC / Celular
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileSelect}
              className="hidden"
            />
            <div className="flex-1 flex gap-2">
              <input
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddUrl()}
                placeholder="Pegar URL de imagen..."
                className="flex-1 px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 outline-none focus:border-primary-500 transition-colors text-sm"
              />
              <button
                onClick={handleAddUrl}
                disabled={!urlInput.trim()}
                className="px-4 py-3 bg-dark-700 hover:bg-dark-600 disabled:opacity-50 text-dark-200 rounded-xl flex items-center gap-2 text-sm transition-all"
              >
                <HiLink className="w-4 h-4" />
                Agregar
              </button>
            </div>
          </div>
          <p className="text-dark-500 text-xs mt-2">Subí imágenes desde tu computadora/celular o pegá URLs. Máx 2MB por imagen.</p>
        </div>

        <div className="flex gap-6">
          <label className="flex items-center gap-2 text-dark-300 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={form.onSale}
              onChange={(e) => setForm({ ...form, onSale: e.target.checked })}
              className="w-4 h-4 rounded border-dark-600 bg-dark-800 text-primary-600"
            />
            En oferta
          </label>
          <label className="flex items-center gap-2 text-dark-300 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              className="w-4 h-4 rounded border-dark-600 bg-dark-800 text-primary-600"
            />
            Destacado
          </label>
        </div>

        <div className="flex gap-3 pt-4">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white rounded-xl font-medium transition-all disabled:opacity-50"
          >
            {loading ? "Guardando..." : product ? "Actualizar Producto" : "Crear Producto"}
          </button>
          <button
            onClick={() => router.back()}
            className="px-6 py-3 border border-dark-700 text-dark-300 rounded-xl hover:text-white transition-all"
          >
            Cancelar
          </button>
        </div>
      </div>
    </motion.div>
  );
}
