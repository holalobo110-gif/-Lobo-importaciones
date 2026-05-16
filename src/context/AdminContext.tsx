"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { auth, db } from "@/lib/firebase";
import {
  signInWithEmailAndPassword,
  signOut as fbSignOut,
  onAuthStateChanged,
  User,
} from "firebase/auth";
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, Timestamp } from "firebase/firestore";
import type { Product } from "@/data/products";

const ADMIN_EMAIL = "alobo8089@gmail.com";
const ADMIN_PASS = "L0B0 jUaN@lobo";

interface AdminUser {
  email: string;
  isLocal: boolean;
}

interface AdminContextType {
  user: AdminUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  products: Product[];
  addProduct: (product: Omit<Product, "id" | "createdAt">) => Promise<void>;
  updateProduct: (id: string, data: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
}

const AdminContext = createContext<AdminContextType>({} as AdminContextType);

function loadLocalProducts(): Product[] {
  try {
    const data = localStorage.getItem("lobo_products");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveLocalProducts(products: Product[]) {
  localStorage.setItem("lobo_products", JSON.stringify(products));
}

export function AdminProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [useFirebase, setUseFirebase] = useState(false);

  useEffect(() => {
    setProducts(loadLocalProducts());
    const unsub = onAuthStateChanged(auth, (u) => {
      if (u) {
        setUser({ email: u.email || "", isLocal: false });
        setUseFirebase(true);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  const loadFirebaseProducts = async () => {
    try {
      const snap = await getDocs(collection(db, "products"));
      const list: Product[] = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Product));
      setProducts(list);
    } catch {}
  };

  const login = async (email: string, password: string) => {
    if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
      setUser({ email, isLocal: true });
      return;
    }
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch {
      throw new Error("Credenciales incorrectas");
    }
  };

  const logout = async () => {
    try { await fbSignOut(auth); } catch {}
    setUser(null);
    setProducts(loadLocalProducts());
  };

  const addProduct = async (product: Omit<Product, "id" | "createdAt">) => {
    if (useFirebase) {
      const docRef = await addDoc(collection(db, "products"), {
        ...product,
        createdAt: Timestamp.now().toMillis(),
      });
      setProducts((prev) => [...prev, { ...product, id: docRef.id, createdAt: Date.now() }]);
    } else {
      const newProduct: Product = {
        ...product,
        id: Date.now().toString(),
        createdAt: Date.now(),
      };
      const updated = [...products, newProduct];
      setProducts(updated);
      saveLocalProducts(updated);
    }
  };

  const updateProduct = async (id: string, data: Partial<Product>) => {
    if (useFirebase) {
      await updateDoc(doc(db, "products", id), data);
    }
    setProducts((prev) => {
      const updated = prev.map((p) => (p.id === id ? { ...p, ...data } : p));
      if (!useFirebase) saveLocalProducts(updated);
      return updated;
    });
  };

  const deleteProduct = async (id: string) => {
    if (useFirebase) {
      await deleteDoc(doc(db, "products", id));
    }
    setProducts((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      if (!useFirebase) saveLocalProducts(updated);
      return updated;
    });
  };

  return (
    <AdminContext.Provider value={{ user, loading, login, logout, products, addProduct, updateProduct, deleteProduct }}>
      {children}
    </AdminContext.Provider>
  );
}

export const useAdmin = () => useContext(AdminContext);
