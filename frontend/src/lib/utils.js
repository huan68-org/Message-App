import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function để merge Tailwind CSS classes
 * Kết hợp clsx (conditional classes) và tailwind-merge (resolve conflicts)
 * 
 * @param {...any} inputs - Các class names cần merge
 * @returns {string} - Chuỗi class names đã được merge
 * 
 * @example
 * cn("px-2 py-1", "px-4") // => "py-1 px-4"
 * cn("text-red-500", condition && "text-blue-500") // => "text-red-500" hoặc "text-blue-500"
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
