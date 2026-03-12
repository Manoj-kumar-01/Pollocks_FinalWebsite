import { NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    // Create a safe filename (remove spaces, etc.)
    const filename = file.name.replace(/\s+/g, '_');
    const publicPath = path.join(process.cwd(), 'public', filename);

    fs.writeFileSync(publicPath, buffer);

    return NextResponse.json({ 
      success: true, 
      url: `/${filename}` 
    });
  } catch (error) {
    console.error('File upload error:', error);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
