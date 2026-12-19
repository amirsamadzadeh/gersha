export interface ProductTypeItem {
  id: string;
  name: string;
  slug: string;
  productsCount: number;
}

export interface CupSizeItem {
  id: string;
  label: string; // مثلاً A, B, C, D, DD
  productsCount: number;
}

export interface WorkshopColorItem {
  id: string;
  name: string;
  hex: string;
}

export interface AdminCategoriesData {
  types: ProductTypeItem[];
  cups: CupSizeItem[];
  colors: WorkshopColorItem[];
}

// موقتاً ماک دیتا؛ بعداً از بک‌اند Express خوانده می‌شود
export async function getAdminCategories(): Promise<AdminCategoriesData> {
  return {
    types: [
      { id: "t-1", name: "اسفنجی", slug: "padded", productsCount: 14 },
      { id: "t-2", name: "نخی", slug: "cotton", productsCount: 9 },
      { id: "t-3", name: "گیپور", slug: "lace", productsCount: 11 },
      { id: "t-4", name: "ورزشی", slug: "sport", productsCount: 5 },
      { id: "t-5", name: "ست", slug: "set", productsCount: 7 },
    ],
    cups: [
      { id: "cup-a", label: "A", productsCount: 6 },
      { id: "cup-b", label: "B", productsCount: 18 },
      { id: "cup-c", label: "C", productsCount: 15 },
      { id: "cup-d", label: "D", productsCount: 8 },
      { id: "cup-dd", label: "DD", productsCount: 4 },
    ],
    colors: [
      { id: "c-black", name: "مشکی", hex: "#1F1F1F" },
      { id: "c-cream", name: "کرمی", hex: "#EFE6DD" },
      { id: "c-burgundy", name: "زرشکی", hex: "#7A1C4B" },
      { id: "c-nude", name: "کالباسی", hex: "#D8A7A7" },
      { id: "c-navy", name: "سرمه‌ای", hex: "#1E3A5F" },
    ],
  };
}
