"use client";
import { ReactNode } from "react";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "@/context/CartContext";
import { AdminProvider } from "@/context/AdminContext";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AdminProvider>
      <CartProvider>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#1e293b",
              color: "#f1f5f9",
              border: "1px solid #334155",
            },
          }}
        />
      </CartProvider>
    </AdminProvider>
  );
}
