import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { readFile } from 'fs/promises';

export async function GET(
    request: NextRequest,
    props: { params: Promise<{ path: string[] }> }
) {
    try {
        const params = await props.params;
        const filePath = path.join(process.cwd(), 'public', 'uploads', ...params.path);

        // Security check: Ensure we don't traverse out of public/uploads
        const allowedDir = path.join(process.cwd(), 'public', 'uploads');
        if (!filePath.startsWith(allowedDir)) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        if (!fs.existsSync(filePath)) {
            // Attempt to fetch from production as fallback
            try {
                const remoteUrl = `https://securetech.sgu.ac.id/api/uploads/${params.path.join('/')}`;
                const remoteRes = await fetch(remoteUrl);
                if (remoteRes.ok) {
                    const arrayBuffer = await remoteRes.arrayBuffer();
                    const buffer = Buffer.from(arrayBuffer);
                    await fs.promises.mkdir(path.dirname(filePath), { recursive: true });
                    await fs.promises.writeFile(filePath, buffer);
                } else {
                    return NextResponse.json({ error: 'File not found' }, { status: 404 });
                }
            } catch {
                return NextResponse.json({ error: 'File not found' }, { status: 404 });
            }
        }

        const fileBuffer = await readFile(filePath);

        // Determine content type based on extension
        const ext = path.extname(filePath).toLowerCase();
        let contentType = 'application/octet-stream';
        if (ext === '.jpg' || ext === '.jpeg') contentType = 'image/jpeg';
        else if (ext === '.png') contentType = 'image/png';
        else if (ext === '.webp') contentType = 'image/webp';
        else if (ext === '.gif') contentType = 'image/gif';

        return new NextResponse(fileBuffer, {
            headers: {
                'Content-Type': contentType,
                'Cache-Control': 'public, max-age=31536000, immutable'
            }
        });
    } catch (error) {
        console.error('Error serving file:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
