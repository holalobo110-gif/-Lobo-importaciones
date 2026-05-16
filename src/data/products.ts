export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  stock: number;
  onSale: boolean;
  salePrice?: number;
  featured: boolean;
  createdAt: number;
}

export const categories = [
  { id: "herramientas", name: "Herramientas", icon: "🔧" },
  { id: "tecnologia", name: "Tecnología", icon: "💻" },
  { id: "accesorios", name: "Accesorios", icon: "🎧" },
  { id: "electronicos", name: "Electrónicos", icon: "⚡" },
  { id: "innovacion", name: "Innovación", icon: "🚀" },
];
