import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
    try {
        const [rows] = await db.query(
            `SELECT id, full_name as name, title, role, bio, photo_url, email,
                    research_interests as specialization, order_index
             FROM team_members 
             WHERE is_active = TRUE 
             ORDER BY order_index ASC, id ASC`
        );

        // Parse JSON fields safely
        const teamMembers = (rows as any[]).map(member => {
            let specialization = [];
            try {
                if (member.specialization) {
                    // Try parsing as standard JSON
                    specialization = JSON.parse(member.specialization);
                }
            } catch (e) {
                // Handle malformed JSON (e.g. single quotes from initial migration)
                try {
                    const fixed = member.specialization.replace(/'/g, '"');
                    specialization = JSON.parse(fixed);
                } catch (e2) {
                    console.warn(`Failed to parse specialization for member ${member.id}:`, member.specialization);
                    specialization = [];
                }
            }

            return {
                ...member,
                slug: member.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                specialization
            };
        });

        return NextResponse.json({ success: true, data: teamMembers });
    } catch (error: any) {
        console.error('Error fetching team members:', error);
        return NextResponse.json(
            {
                success: false,
                message: 'Failed to fetch team members',
                error: error.message, // Exposed for debugging
                stack: error.stack     // Exposed for debugging
            },
            { status: 500 }
        );
    }
}
