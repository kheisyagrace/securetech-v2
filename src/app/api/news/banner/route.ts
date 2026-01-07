import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
    try {
        // Fetch latest 5 published news with images, ordered by created_at DESC
        const [rows] = await db.query(
            `SELECT id, title, slug, type, excerpt, image_url, 
                    link_type, external_url, created_at, event_date
             FROM news_events 
             WHERE status = 'published' 
               AND image_url IS NOT NULL 
               AND image_url != ''
             ORDER BY created_at DESC 
             LIMIT 5`
        );

        return NextResponse.json({
            success: true,
            data: rows
        });
    } catch (error: any) {
        console.error('Error fetching banner news:', error);
        return NextResponse.json(
            {
                success: false,
                message: 'Failed to fetch banner news',
                error: error.message,
            },
            { status: 500 }
        );
    }
}
