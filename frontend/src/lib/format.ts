export function formatVnd(amount: number): string {
  return `${amount.toLocaleString("vi-VN")} ₫`;
}

export function imageUrl(image: string | null | undefined): string {
  if (!image) return "/images/usb-c-charger-20w.jpg";
  return `/images/${image.split("/").pop()}`;
}

export const GRADE_MEANING: Record<string, string> = {
  A: "Like new",
  B: "Light wear",
  C: "Visible wear",
  Parts: "For parts",
};

export const CATEGORY_NAME: Record<string, string> = {
  laptop: "Laptop",
  "dien-thoai": "Điện thoại",
  "may-tinh-bang": "Máy tính bảng",
  "phu-kien": "Phụ kiện",
};
