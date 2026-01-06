const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { generateUniqueSlug } = require('../utils/slugify');

// GET /api/team - Get all active team members (public)
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT id, full_name as name, title, role, bio, photo_url, email, 
                    research_interests as specialization, order_index
             FROM team_members 
             WHERE is_active = TRUE 
             ORDER BY order_index ASC, id ASC`
        );

        // Parse JSON fields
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

// GET /api/team/:id - Get single team member by ID
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT id, full_name as name, title, role, bio, photo_url, email,
                    research_interests as specialization, order_index, is_active
             FROM team_members 
             WHERE id = ? AND is_active = TRUE`,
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

module.exports = router;
