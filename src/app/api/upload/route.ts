import { NextRequest, NextResponse } from 'next/server';
import { uploadToR2, getR2Client } from '@/lib/r2';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // If Cloudflare R2 is configured, upload directly to R2
    if (getR2Client()) {
      const { url, key } = await uploadToR2(buffer, file.name, file.type || 'image/jpeg');
      return NextResponse.json({ success: true, url, key, provider: 'cloudflare-r2' });
    }

    // Fallback: If R2 env variables not added yet, return as a data URL preview so user can test locally
    const base64 = buffer.toString('base64');
    const dataUrl = `data:${file.type || 'image/jpeg'};base64,${base64}`;

    return NextResponse.json({
      success: true,
      url: dataUrl,
      provider: 'local-preview',
      note: 'Cloudflare R2 env variables not set yet. Saved as preview URL. Add R2_ACCOUNT_ID and keys in Vercel to activate permanent R2 storage.'
    });
  } catch (err: any) {
    console.error('Upload error:', err);
    return NextResponse.json({ error: err.message || 'Upload failed' }, { status: 500 });
  }
}
