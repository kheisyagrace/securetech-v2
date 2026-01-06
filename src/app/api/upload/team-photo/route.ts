import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { verifyAuth } from '@/lib/auth';

export async function POST(request: NextRequest) {
    try {
        // Verify authentication
        const authResult = await verifyAuth(request);
        if (!authResult.authenticated) {
            return NextResponse.json(
                { success: false, message: 'Unauthorized' },
                { status: 401 }
            );
        }

        const formData = await request.formData();
        const file = formData.get('photo') as File;

        if (!file) {
            return NextResponse.json(
                { success: false, message: 'No file uploaded' },
                { status: 400 }
            );
        }

        // Validate file type
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
        if (!allowedTypes.includes(file.type)) {
            return NextResponse.json(
                { success: false, message: 'Invalid file type. Only JPG, PNG, and WEBP are allowed.' },
                { status: 400 }
            );
        }

        // Validate file size (5MB max)
        if (file.size > 5 * 1024 * 1024) {
            return NextResponse.json(
                { success: false, message: 'File size too large. Maximum size is 5MB.' },
                { status: 400 }
            );
        }

        // Create upload directory if it doesn't exist
        const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'team');
        if (!existsSync(uploadDir)) {
            await mkdir(uploadDir, { recursive: true });
        }

        // Generate unique filename
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.name);
        const nameWithoutExt = path.basename(file.name, ext)
            .replace(/[^a-z0-9]/gi, '-')
            .toLowerCase();
        const filename = `${nameWithoutExt}-${uniqueSuffix}${ext}`;

        // Save file
        const filepath = path.join(uploadDir, filename);
        await writeFile(filepath, buffer);

        // Return URL (served via API to bypass static file issues in production)
        const photoUrl = `/api/uploads/team/${filename}`;

        return NextResponse.json({
            success: true,
            message: 'Photo uploaded successfully',
            data: {
                url: photoUrl,
                filename: filename,
                size: file.size
            }
        });
    } catch (error) {
        console.error('Error uploading photo:', error);
        return NextResponse.json(
            { success: false, message: 'Failed to upload photo' },
            { status: 500 }
        );
    }
}
