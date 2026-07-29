import { readFile } from "fs/promises";
import { NextResponse } from "next/server";
import {
  getUploadContentType,
  resolveUploadFilePath,
} from "@/lib/uploads";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await params;
  const filepath = resolveUploadFilePath(segments);

  if (!filepath) {
    return new NextResponse("Not found", { status: 404 });
  }

  try {
    const buffer = await readFile(filepath);
    return new NextResponse(buffer, {
      headers: {
        "Content-Type": getUploadContentType(filepath),
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
