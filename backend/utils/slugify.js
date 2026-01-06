const slugify = (text) => {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')           // Replace spaces with -
        .replace(/[^\w\-]+/g, '')       // Remove all non-word chars
        .replace(/\-\-+/g, '-')         // Replace multiple - with single -
        .replace(/^-+/, '')             // Trim - from start of text
        .replace(/-+$/, '');            // Trim - from end of text
};

/**
 * Generate unique slug from name
 * @param {string} name - The name to slugify
 * @param {object} db - Database connection
 * @param {number} excludeId - ID to exclude from uniqueness check (for updates)
 * @returns {Promise<string>} - Unique slug
 */
const generateUniqueSlug = async (name, db, excludeId = null) => {
    let slug = slugify(name);
    let counter = 1;
    let uniqueSlug = slug;

    while (true) {
        const query = excludeId
            ? 'SELECT id FROM team_members WHERE slug = ? AND id != ?'
            : 'SELECT id FROM team_members WHERE slug = ?';

        const params = excludeId ? [uniqueSlug, excludeId] : [uniqueSlug];
        const [existing] = await db.query(query, params);

        if (existing.length === 0) {
            break;
        }

        uniqueSlug = `${slug}-${counter}`;
        counter++;
    }

    return uniqueSlug;
};

module.exports = { slugify, generateUniqueSlug };
