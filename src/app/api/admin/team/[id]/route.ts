import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { verifyAuth } from '@/lib/auth';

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
            `SELECT id, name, title, role, bio, photo_url, email,
                    research_interests as specialization, order_index, is_active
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
                        return JSON.parse((rows as any[])[0].specialization);
                    } catch (e) {
                        // Fix for malformed JSON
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
        const { name, title, role, bio, email, specialization, photo_url, order_index, is_active } = body;

        // Check if exists
        const [existing] = await db.query('SELECT id FROM team_members WHERE id = ?', [params.id]);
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

        // Update
        await db.query(
            `UPDATE team_members 
             SET name = ?, title = ?, role = ?, bio = ?, email = ?,
                 research_interests = ?, photo_url = ?, order_index = ?, is_active = ?
             WHERE id = ?`,
            [
                name,
                title || null,
                role,
                bio || null,
                email || null,
                specialization ? JSON.stringify(specialization) : null,
                photo_url || null,
                order_index !== undefined ? order_index : 0,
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
