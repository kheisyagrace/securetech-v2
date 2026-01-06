import { NextResponse } from 'next/server';
import { readdir } from 'fs/promises';
import path from 'path';
import fs from 'fs';

export async function GET() {
    try {
        const cwd = process.cwd();
        const uploadDir = path.join(cwd, 'public', 'uploads', 'team');

        let files: string[] = [];
        let error = null;
        let exists = false;

        if (fs.existsSync(uploadDir)) {
            exists = true;
            try {
                files = await readdir(uploadDir);
            } catch (e: any) {
                error = e.message;
            }
        }

        return NextResponse.json({
            cwd,
            uploadDir,
            exists,
            files: files.slice(0, 20), // List first 20 files
            totalFiles: files.length,
            error
        });
    } catch (e: any) {
        return NextResponse.json({ error: e.message, stack: e.stack });
    }
}
