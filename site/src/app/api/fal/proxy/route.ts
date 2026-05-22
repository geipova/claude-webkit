import { NextRequest, NextResponse } from "next/server";

const FAL_URL = "https://fal.run";

async function proxyRequest(req: NextRequest) {
  const url = new URL(req.url);
  const targetPath = url.searchParams.get("fal_path") ?? url.pathname.replace("/api/fal/proxy", "");
  const targetUrl = `${FAL_URL}${targetPath}${url.search.replace(/[?&]fal_path=[^&]*/, "")}`;

  const headers: Record<string, string> = {
    Authorization: `Key ${process.env.FAL_KEY}`,
    "Content-Type": req.headers.get("content-type") ?? "application/json",
  };

  const body = req.method !== "GET" && req.method !== "HEAD" ? await req.text() : undefined;

  const response = await fetch(targetUrl, {
    method: req.method,
    headers,
    body,
  });

  const data = await response.text();
  return new NextResponse(data, {
    status: response.status,
    headers: { "Content-Type": response.headers.get("content-type") ?? "application/json" },
  });
}

export async function GET(req: NextRequest) {
  return proxyRequest(req);
}

export async function POST(req: NextRequest) {
  return proxyRequest(req);
}

export async function PUT(req: NextRequest) {
  return proxyRequest(req);
}
