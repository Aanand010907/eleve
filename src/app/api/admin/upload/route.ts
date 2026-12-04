import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth/session";
import {
  detectImageFormatFromMagicBytes,
  isSameOriginRequest,
} from "@/lib/security/validate";

const MAX_BYTES = 15 * 1024 * 1024; // 15 MB
const MAX_DIMENSION = 8000;

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Image exceeds 15 MB limit." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const detectedFormat = detectImageFormatFromMagicBytes(buffer);
    if (!detectedFormat) {
      return NextResponse.json(
        {
          error:
            "Invalid or unsupported image file content. Upload a valid JPEG, PNG, WebP, or HEIC photograph.",
        },
        { status: 400 }
      );
    }

    // Validate decoded image dimensions before processing
    const rawMeta = await sharp(buffer).metadata();
    if (
      !rawMeta.width ||
      !rawMeta.height ||
      rawMeta.width > MAX_DIMENSION ||
      rawMeta.height > MAX_DIMENSION
    ) {
      return NextResponse.json(
        { error: `Image dimensions must be within ${MAX_DIMENSION}×${MAX_DIMENSION}px.` },
        { status: 400 }
      );
    }

    const rotateDeg = Number(formData.get("rotateDeg") || 0);
    const cropAspect = String(formData.get("cropAspect") || "original");
    const brightness = clamp(Number(formData.get("brightness") || 1), 0.85, 1.15);
    const saturation = clamp(Number(formData.get("saturation") || 1), 0.85, 1.15);

    const id = crypto.randomUUID();
    const ext =
      detectedFormat === "png"
        ? "png"
        : detectedFormat === "webp"
          ? "webp"
          : "jpg";
    const mastersDir = path.resolve(process.cwd(), "data/masters");
    const uploadsDir = path.resolve(process.cwd(), "public/uploads");
    await fs.mkdir(mastersDir, { recursive: true });
    await fs.mkdir(uploadsDir, { recursive: true });

    const masterPath = path.join(mastersDir, `${id}.${ext}`);
    await fs.writeFile(masterPath, buffer);

    // Auto-orient, rotate, crop, subtle lighting, strip EXIF/GPS, encode WebP
    let pipeline = sharp(buffer).rotate();
    if ([90, 180, 270].includes(rotateDeg)) {
      pipeline = pipeline.rotate(rotateDeg);
    }

    const orientedBuf = await pipeline.toBuffer();
    const meta = await sharp(orientedBuf).metadata();
    const w = meta.width || 1200;
    const h = meta.height || 1200;

    let finalPipeline = sharp(orientedBuf);

    const ratioMap: Record<string, number> = {
      "4:5": 0.8,
      "1:1": 1.0,
      "16:10": 1.6,
    };
    const targetRatio = ratioMap[cropAspect];
    if (targetRatio && w > 0 && h > 0) {
      const currentRatio = w / h;
      let cropW = w;
      let cropH = h;
      let left = 0;
      let top = 0;
      if (currentRatio > targetRatio) {
        cropW = Math.round(h * targetRatio);
        left = Math.round((w - cropW) / 2);
      } else if (currentRatio < targetRatio) {
        cropH = Math.round(w / targetRatio);
        top = Math.round((h - cropH) / 2);
      }
      finalPipeline = finalPipeline.extract({ left, top, width: cropW, height: cropH });
    }

    const outFilename = `${id}.webp`;
    const outPath = path.join(uploadsDir, outFilename);

    await finalPipeline
      .resize({ width: 1600, withoutEnlargement: true })
      .modulate({ brightness, saturation })
      .webp({ quality: 84, effort: 5 })
      .toFile(outPath);

    return NextResponse.json({
      ok: true,
      imageUrl: `/uploads/${outFilename}`,
      originalMasterPath: `data/masters/${id}.${ext}`,
    });
  } catch {
    return NextResponse.json(
      { error: "Image optimization failed." },
      { status: 500 }
    );
  }
}
