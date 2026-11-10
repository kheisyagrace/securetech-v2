import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { verifyAuth } from '@/lib/auth';

function slugify(text: string) {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')
        .replace(/[^\w\-]+/g, '')
        .replace(/\-\-+/g, '-')
        .replace(/^-+/, '')
        .replace(/-+$/, '');
}

export async function GET(
    request: NextRequest,
    props: { params: Promise<{ id: string }> }
) {
    try {
        const params = await props.params;
        const authResult = await verifyAuth(request);
        if (!authResult.authenticated) {
            return NextResponse.json(
                { success: false, message: 'Unauthorized' },
                { status: 401 }
            );
        }

        const [rows] = await db.query(
            `SELECT id, name, slug, role, bio, photo_url, email,
                    specialization, display_order, is_active
             FROM team_members 
             WHERE id = ?`,
            [params.id]
        );

        if ((rows as any[]).length === 0) {
            return NextResponse.json(
                { success: false, message: 'Team member not found' },
                { status: 404 }
            );
        }

        const member = {
            ...(rows as any[])[0],
            specialization: (rows as any[])[0].specialization
                ? (() => {
                    try {
                        const val = (rows as any[])[0].specialization;
                        if (typeof val === 'string') return JSON.parse(val);
                        return val;
                    } catch (e) {
                        try {
                            return JSON.parse((rows as any[])[0].specialization.replace(/'/g, '"'));
                        } catch (e2) {
                            return [];
                        }
                    }
                })()
                : []
        };

        return NextResponse.json({ success: true, data: member });
    } catch (error: any) {
        console.error('Error fetching team member:', error);
        return NextResponse.json(
            {
                success: false,
                message: 'Failed to fetch team member',
                error: error.message,
                sqlMessage: error.sqlMessage,
                stack: error.stack
            },
            { status: 500 }
        );
    }
}

export async function PUT(
    request: NextRequest,
    props: { params: Promise<{ id: string }> }
) {
    try {
        const params = await props.params;
        const authResult = await verifyAuth(request);
        if (!authResult.authenticated) {
            return NextResponse.json(
                { success: false, message: 'Unauthorized' },
                { status: 401 }
            );
        }

        const body = await request.json();
        const { name, role, bio, email, specialization, photo_url, display_order, is_active } = body;

        // Check if exists
        const [existing] = await db.query('SELECT id, name FROM team_members WHERE id = ?', [params.id]);
        if ((existing as any[]).length === 0) {
            return NextResponse.json(
                { success: false, message: 'Team member not found' },
                { status: 404 }
            );
        }

        // Validation
        if (!name || !role) {
            return NextResponse.json(
                { success: false, message: 'Name and role are required' },
                { status: 400 }
            );
        }

        // Logic to update slug if name changed
        // For simplicity, let's keep original slug if name not changed, or regenerate
        // But regenerating might conflict.
        // Let's check if name changed.
        /*
        const oldName = (existing as any[])[0].name;
        let slug;
        if (oldName !== name) {
             slug = slugify(name);
             // check dup?
        }
        */
        // User didn't strictly require slug updates. Let's JUST update other fields for safety unless critical.
        // Actually, if I don't update slug, database keeps old slug. That's fine.
        // But what if user WANTS to update name?
        // I will SKIP slug update in PUT for now to minimize unique constraint errors, unless user asks.
        // Wait, the INSERT requires slug. UPDATE doesn't 'require' it to change.

        // Update
        await db.query(
            `UPDATE team_members 
             SET name = ?, role = ?, bio = ?, email = ?,
                 specialization = ?, photo_url = ?, display_order = ?, is_active = ?
             WHERE id = ?`,
            [
                name,
                role,
                bio || null,
                email || null,
                specialization ? JSON.stringify(specialization) : null,
                photo_url || null,
                display_order !== undefined ? display_order : 0,
                is_active !== undefined ? is_active : true,
                params.id
            ]
        );

        return NextResponse.json({
            success: true,
            message: 'Team member updated successfully'
        });
    } catch (error: any) {
        console.error('Error updating team member:', error);
        return NextResponse.json(
            {
                success: false,
                message: 'Failed to update team member',
                error: error.message,
                sqlMessage: error.sqlMessage,
                stack: error.stack
            },
            { status: 500 }
        );
    }
}

export async function DELETE(
    request: NextRequest,
    props: { params: Promise<{ id: string }> }
) {
    try {
        const params = await props.params;
        const authResult = await verifyAuth(request);
        if (!authResult.authenticated) {
            return NextResponse.json(
                { success: false, message: 'Unauthorized' },
                { status: 401 }
            );
        }

        const [existing] = await db.query('SELECT id FROM team_members WHERE id = ?', [params.id]);
        if ((existing as any[]).length === 0) {
            return NextResponse.json(
                { success: false, message: 'Team member not found' },
                { status: 404 }
            );
        }

        // Soft delete
        await db.query('UPDATE team_members SET is_active = FALSE WHERE id = ?', [params.id]);

        return NextResponse.json({
            success: true,
            message: 'Team member deleted successfully'
        });
    } catch (error: any) {
        console.error('Error deleting team member:', error);
        return NextResponse.json(
            {
                success: false,
                message: 'Failed to delete team member',
                error: error.message,
                sqlMessage: error.sqlMessage,
                stack: error.stack
            },
            { status: 500 }
        );
    }
}

export async function POST(
    request: NextRequest,
    props: { params: Promise<{ id: string }> }
) {
    const override = request.headers.get("x-http-method-override") || request.nextUrl.searchParams.get("_method");
    if (override?.toUpperCase() === "DELETE") {
        return DELETE(request, props);
    }
    return PUT(request, props);
}
