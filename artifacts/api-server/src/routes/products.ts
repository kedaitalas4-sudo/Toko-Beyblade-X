import { Router, type IRouter } from "express";
import {
  ListProductsQueryParams,
  ListProductsResponse,
  GetProductsSummaryResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const SPREADSHEET_ID = "1ZZ5QNfA4vbq2MuxldfvXh0oD79ciWX__hRSB6EqFVnc";
const SHEET_GID = "0";
const CSV_URL = `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/export?format=csv&gid=${SHEET_GID}`;

interface RawProduct {
  id: string;
  kode: string;
  nama: string;
  harga: number;
  kondisi: string;
  deskripsi: string;
  stok: number;
}

function parseCSV(csvText: string): RawProduct[] {
  const lines = csvText.trim().split("\n");
  if (lines.length < 2) return [];

  const products: RawProduct[] = [];

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;

    const cols = parseCSVLine(line);
    if (cols.length < 5) continue;

    const namaRaw = (cols[0] ?? "").trim();
    const hargaRaw = (cols[1] ?? "").trim().replace(/[^0-9.]/g, "");
    const kondisiRaw = (cols[2] ?? "").trim();
    const deskripsiRaw = (cols[3] ?? "").trim();
    const stokRaw = (cols[4] ?? "").trim().replace(/[^0-9]/g, "");
    const kodeRaw = (cols[5] ?? "").trim();

    if (!namaRaw) continue;

    products.push({
      id: String(i),
      kode: kodeRaw || "-",
      nama: namaRaw,
      harga: parseFloat(hargaRaw) || 0,
      kondisi: kondisiRaw || "Tidak Diketahui",
      deskripsi: deskripsiRaw || "",
      stok: parseInt(stokRaw, 10) || 0,
    });
  }

  return products;
}

function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      result.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current);

  return result;
}

let cache: { data: RawProduct[]; fetchedAt: number } | null = null;
const CACHE_TTL_MS = 60_000;

async function getProducts(): Promise<RawProduct[]> {
  const now = Date.now();
  if (cache && now - cache.fetchedAt < CACHE_TTL_MS) {
    return cache.data;
  }

  const response = await fetch(CSV_URL, {
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; KatalogToko/1.0)",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch spreadsheet: ${response.status}`);
  }

  const csvText = await response.text();
  const products = parseCSV(csvText);

  cache = { data: products, fetchedAt: now };
  return products;
}

router.get("/products", async (req, res): Promise<void> => {
  const query = ListProductsQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }

  let products = await getProducts();

  const { search, kondisi } = query.data;

  if (search) {
    const searchLower = search.toLowerCase();
    products = products.filter((p) =>
      p.nama.toLowerCase().includes(searchLower) ||
      p.deskripsi.toLowerCase().includes(searchLower)
    );
  }

  if (kondisi) {
    products = products.filter(
      (p) => p.kondisi.toLowerCase() === kondisi.toLowerCase()
    );
  }

  res.json(
    ListProductsResponse.parse({
      products,
      total: products.length,
    })
  );
});

router.get("/products/summary", async (_req, res): Promise<void> => {
  const products = await getProducts();

  const totalStock = products.reduce((sum, p) => sum + p.stok, 0);
  const totalPriceSum = products.reduce((sum, p) => sum + p.harga, 0);
  const averagePrice = products.length > 0 ? totalPriceSum / products.length : 0;

  const kondisiBreakdown: Record<string, number> = {};
  for (const p of products) {
    kondisiBreakdown[p.kondisi] = (kondisiBreakdown[p.kondisi] ?? 0) + 1;
  }

  res.json(
    GetProductsSummaryResponse.parse({
      totalProducts: products.length,
      totalStock,
      kondisiBreakdown,
      averagePrice,
    })
  );
});

export default router;
