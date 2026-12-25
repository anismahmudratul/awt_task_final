import { Product } from "@/types/product";

export const mockProducts: Product[] = [
  { id: 1, name: "iPhone 15 Pro", description: "Flagship smartphone with titanium frame", price: 999.99, stock: 25, category: "Electronics", isActive: true, createdAt: "2026-12-01T10:00:00Z", updatedAt: "2026-12-01T10:00:00Z" },
  { id: 2, name: "MacBook Air M3", description: null, price: 1099.00, stock: 12, category: "Electronics", isActive: true, createdAt: "2026-12-02T10:00:00Z", updatedAt: "2026-12-02T10:00:00Z" },
  { id: 3, name: "Ergonomic Chair", description: "Mesh office chair with lumbar support", price: 249.50, stock: 8, category: "Furniture", isActive: true, createdAt: "2026-12-03T10:00:00Z", updatedAt: "2026-12-03T10:00:00Z" },
  { id: 4, name: "Standing Desk", description: "Motorized height-adjustable desk", price: 399.00, stock: 5, category: "Furniture", isActive: false, createdAt: "2026-12-04T10:00:00Z", updatedAt: "2026-12-04T10:00:00Z" },
  { id: 5, name: "Mechanical Keyboard", description: "Tactile wireless keyboard", price: 89.99, stock: 40, category: "Accessories", isActive: true, createdAt: "2026-12-05T10:00:00Z", updatedAt: "2026-12-05T10:00:00Z" },
  { id: 6, name: "USB-C Hub", description: "7-in-1 aluminum adapter", price: 39.99, stock: 60, category: "Accessories", isActive: true, createdAt: "2026-12-06T10:00:00Z", updatedAt: "2026-12-06T10:00:00Z" },
];