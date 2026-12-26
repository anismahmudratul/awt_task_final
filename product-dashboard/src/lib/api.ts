import axios from "axios";
import { Product } from "@/types/product";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000",
  headers: {
    "Content-Type": "application/json",
  },
});

export function extractErrorMessages(error: unknown): string[] {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as { message?: string | string[]; error?: string } | undefined;
    if (data?.message) {
      return Array.isArray(data.message) ? data.message : [data.message];
    }
    if (data?.error) {
      return [data.error];
    }
    if (error.message) {
      return [error.message];
    }
  }
  if (error instanceof Error) {
    return [error.message];
  }
  return ["Something went wrong. Please try again."];
}

export function sortNewestFirst(products: Product[]): Product[] {
  return [...products].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}
