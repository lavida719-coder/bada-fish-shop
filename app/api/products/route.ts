import { NextResponse } from "next/server";

// Example catalog data. Replace with the store's current inventory before taking orders.
const catalog = [
  { id: "mackerel", name: "고등어", category: "생선", use: ["구이", "조림"] },
  { id: "yellow-croaker", name: "참조기", category: "생선", use: ["구이", "찜"] },
  { id: "seasonal-shellfish", name: "제철 조개", category: "해산물", use: ["탕", "찜"] },
];

export async function GET() {
  return NextResponse.json(
    { items: catalog, catalogType: "example", note: "실제 품목과 재고 정보로 교체해 주세요." },
    { headers: { "Cache-Control": "no-store" } },
  );
}
