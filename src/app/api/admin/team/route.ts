import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { verifyAuth } from '@/lib/auth';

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
            `SELECT id, name, title, role, bio, photo_url, email,
                    research_interests as specialization, order_index, is_active,
                    created_at, updated_at
             FROM team_members 
             ORDER BY order_index ASC, id ASC`
        );

        const teamMembers = (rows as any[]).map(member => {
            let specialization = [];
            try {
                if (member.specialization) {
                    specialization = JSON.parse(member.specialization);
                }
            } catch (e) {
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
        const { name, title, role, bio, email, specialization, photo_url, is_active } = body;

        // Validation
        if (!name || !role) {
            return NextResponse.json(
                { success: false, message: 'Name and role are required' },
                { status: 400 }
            );
        }

        // Get max order_index
        const [maxOrder] = await db.query(
            'SELECT COALESCE(MAX(order_index), 0) as max_order FROM team_members'
        );
        const order_index = (maxOrder as any[])[0].max_order + 1;

        // Insert team member
        const [result] = await db.query(
            `INSERT INTO team_members 
             (name, title, role, bio, email, research_interests, photo_url, order_index, is_active)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                name,
                title || null,
                role,
                bio || null,
                email || null,
                specialization ? JSON.stringify(specialization) : null,
                photo_url || null,
                order_index,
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
                sqlMessage: error.sqlMessage, // Specific for MySQL/MariaDB
                stack: error.stack
            },
            { status: 500 }
        );
    }
}
