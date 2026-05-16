"use client";
import { Suspense, useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAdmin } from "@/context/AdminContext";
import ProductForm from "@/components/admin/ProductForm";

function EditForm() {
  const { user, loading, products } = useAdmin();
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const product = useMemo(() => products.find((p) => p.id === id), [products, id]);

  useEffect(() => {
    if (!loading && !user) router.push("/admin");
    if (!loading && id && !product) router.push("/admin/dashboard");
  }, [user, loading, id, product, router]);

  if (loading || !user || !product) return null;

  return (
    <div className="min-h-screen bg-dark-950">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <ProductForm product={product} />
      </div>
    </div>
  );
}

export default function EditProductPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-dark-950 flex items-center justify-center text-dark-400">Cargando...</div>}>
      <EditForm />
    </Suspense>
  );
}
