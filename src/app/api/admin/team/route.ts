import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { verifyAuth } from '@/lib/auth';

function slugify(text: string) {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')     // Replace spaces with -
        .replace(/[^\w\-]+/g, '') // Remove all non-word chars
        .replace(/\-\-+/g, '-')   // Replace multiple - with single -
        .replace(/^-+/, '')       // Trim - from start
        .replace(/-+$/, '');      // Trim - from end
}

export async function GET(request: NextRequest) {
    try {
        // Verify authentication
        const authResult = await verifyAuth(request);
        if (!authResult.authenticated) {
            return NextResponse.json(
                { success: false, message: 'Unauthorized' },
                { status: 401 }
            );
        }

        const [rows] = await db.query(
            `SELECT id, name, role, bio, photo_url, email,
                    specialization, display_order, is_active,
                    created_at, updated_at
             FROM team_members 
             ORDER BY display_order ASC, id ASC`
        );

        const teamMembers = (rows as any[]).map(member => {
            let specialization = [];
            try {
                if (member.specialization) {
                    // It might be already an object/array if the driver parses JSON types automatically
                    if (typeof member.specialization === 'string') {
                        specialization = JSON.parse(member.specialization);
                    } else {
                        specialization = member.specialization;
                    }
                }
            } catch (e) {
                try {
                    const fixed = (member.specialization as string).replace(/'/g, '"');
                    specialization = JSON.parse(fixed);
                } catch (e2) {
                    console.warn(`Failed to parse specialization for member ${member.id}:`, member.specialization);
                    specialization = [];
                }
            }

            return {
                ...member,
                specialization
            };
        });

        return NextResponse.json({ success: true, data: teamMembers });
    } catch (error) {
        console.error('Error fetching team members:', error);
        return NextResponse.json(
            { success: false, message: 'Failed to fetch team members' },
            { status: 500 }
        );
    }
}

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

        const body = await request.json();
        const { name, role, bio, email, specialization, photo_url, is_active } = body;

        // Validation
        if (!name || !role) {
            return NextResponse.json(
                { success: false, message: 'Name and role are required' },
                { status: 400 }
            );
        }

        // Generate slug
        let slug = slugify(name);

        // Check for duplicate slug and append random if needed
        const [slugCheck] = await db.query('SELECT id FROM team_members WHERE slug = ?', [slug]);
        if ((slugCheck as any[]).length > 0) {
            slug = `${slug}-${Math.floor(Math.random() * 1000)}`;
        }

        // Get max display_order
        const [maxOrder] = await db.query(
            'SELECT COALESCE(MAX(display_order), 0) as max_order FROM team_members'
        );
        const display_order = (maxOrder as any[])[0].max_order + 1;

        // Insert team member
        const [result] = await db.query(
            `INSERT INTO team_members 
             (name, slug, role, bio, email, specialization, photo_url, display_order, is_active)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                name,
                slug,
                role,
                bio || null,
                email || null,
                specialization ? JSON.stringify(specialization) : null,
                photo_url || null,
                display_order,
                is_active !== undefined ? is_active : true
            ]
        );

        return NextResponse.json({
            success: true,
            message: 'Team member created successfully',
            data: { id: (result as any).insertId }
        }, { status: 201 });
    } catch (error: any) {
        console.error('Error creating team member:', error);
        return NextResponse.json(
            {
                success: false,
                message: 'Failed to create team member',
                error: error.message,
                sqlMessage: error.sqlMessage,
                stack: error.stack
            },
            { status: 500 }
        );
    }
}
