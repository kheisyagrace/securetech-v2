const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authenticateToken } = require('../middleware/auth');
const { generateUniqueSlug } = require('../utils/slugify');

// All admin routes require authentication
router.use(authenticateToken);

// GET /api/admin/team - Get all team members (including inactive)
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT id, full_name as name, title, role, bio, photo_url, email,
                    research_interests as specialization, order_index, is_active,
                    created_at, updated_at
             FROM team_members 
             ORDER BY order_index ASC, id ASC`
        );

        const teamMembers = rows.map(member => ({
            ...member,
            specialization: member.specialization ? JSON.parse(member.specialization) : []
        }));

        res.json({ success: true, data: teamMembers });
    } catch (error) {
        console.error('Error fetching team members:', error);
        res.status(500).json({ success: false, message: 'Failed to fetch team members' });
    }
});

// GET /api/admin/team/:id - Get single team member
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT id, full_name as name, title, role, bio, photo_url, email,
                    research_interests as specialization, order_index, is_active
             FROM team_members 
             WHERE id = ?`,
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Team member not found' });
        }

        const member = {
            ...rows[0],
            specialization: rows[0].specialization ? JSON.parse(rows[0].specialization) : []
        };

        res.json({ success: true, data: member });
    } catch (error) {
        console.error('Error fetching team member:', error);
        res.status(500).json({ success: false, message: 'Failed to fetch team member' });
    }
});

// POST /api/admin/team - Create new team member
router.post('/', async (req, res) => {
    try {
        const { name, title, role, bio, email, specialization, photo_url, is_active } = req.body;

        // Validation
        if (!name || !role) {
            return res.status(400).json({
                success: false,
                message: 'Name and role are required'
            });
        }

        // Get max order_index
        const [maxOrder] = await db.query(
            'SELECT COALESCE(MAX(order_index), 0) as max_order FROM team_members'
        );
        const order_index = maxOrder[0].max_order + 1;

        // Insert team member
        const [result] = await db.query(
            `INSERT INTO team_members 
             (full_name, title, role, bio, email, research_interests, photo_url, order_index, is_active)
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

        res.status(201).json({
            success: true,
            message: 'Team member created successfully',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error creating team member:', error);
        res.status(500).json({ success: false, message: 'Failed to create team member' });
    }
});

// PUT /api/admin/team/:id - Update team member
router.put('/:id', async (req, res) => {
    try {
        const { name, title, role, bio, email, specialization, photo_url, order_index, is_active } = req.body;

        // Check if team member exists
        const [existing] = await db.query('SELECT id FROM team_members WHERE id = ?', [req.params.id]);
        if (existing.length === 0) {
            return res.status(404).json({ success: false, message: 'Team member not found' });
        }

        // Validation
        if (!name || !role) {
            return res.status(400).json({
                success: false,
                message: 'Name and role are required'
            });
        }

        // Update team member
        await db.query(
            `UPDATE team_members 
             SET full_name = ?, title = ?, role = ?, bio = ?, email = ?,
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
                req.params.id
            ]
        );

        res.json({
            success: true,
            message: 'Team member updated successfully'
        });
    } catch (error) {
        console.error('Error updating team member:', error);
        res.status(500).json({ success: false, message: 'Failed to update team member' });
    }
});

// DELETE /api/admin/team/:id - Delete team member (soft delete)
router.delete('/:id', async (req, res) => {
    try {
        const [existing] = await db.query('SELECT id FROM team_members WHERE id = ?', [req.params.id]);
        if (existing.length === 0) {
            return res.status(404).json({ success: false, message: 'Team member not found' });
        }

        // Soft delete
        await db.query('UPDATE team_members SET is_active = FALSE WHERE id = ?', [req.params.id]);

        res.json({
            success: true,
            message: 'Team member deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting team member:', error);
        res.status(500).json({ success: false, message: 'Failed to delete team member' });
    }
});

// PUT /api/admin/team/reorder - Update order of multiple team members
router.put('/reorder/batch', async (req, res) => {
    try {
        const { orders } = req.body; // Array of { id, order_index }

        if (!Array.isArray(orders)) {
            return res.status(400).json({ success: false, message: 'Orders must be an array' });
        }

        // Update each team member's order
        for (const item of orders) {
            await db.query(
                'UPDATE team_members SET order_index = ? WHERE id = ?',
                [item.order_index, item.id]
            );
        }

        res.json({
            success: true,
            message: 'Team members reordered successfully'
        });
    } catch (error) {
        console.error('Error reordering team members:', error);
        res.status(500).json({ success: false, message: 'Failed to reorder team members' });
    }
});

module.exports = router;
