import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const file = formData.get('image') as File | null;

        if (!file) {
            console.error('Upload error: No file in request');
            return NextResponse.json({ success: false, error: 'No file uploaded' }, { status: 400 });
        }

        console.log('Uploading file:', file.name, 'Size:', file.size);

        // Read file into buffer
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        // Ensure uploads directory exists
        const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
        await fs.promises.mkdir(uploadsDir, { recursive: true });

        const fileName = `${Date.now()}_${file.name}`;
        const filePath = path.join(uploadsDir, fileName);

        await fs.promises.writeFile(filePath, buffer);
        console.log('File saved to:', filePath);

        const urlPath = `/uploads/${fileName}`;
        return NextResponse.json({ success: true, data: { url: urlPath } });
    } catch (error) {
        console.error('Upload error:', error);
        return NextResponse.json({
            success: false,
            error: error instanceof Error ? error.message : 'Upload failed'
        }, { status: 500 });
    }
}
