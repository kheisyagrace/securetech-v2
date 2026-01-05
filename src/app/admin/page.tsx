export default function AdminDashboardPage() {
    return (
        <div>
            <h1 className="font-serif text-3xl mb-6">Dashboard Overview</h1>
            <p className="text-text-secondary mb-8">
                Welcome to the Research Center Admin Portal. Select a module from the sidebar to manage content.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg border border-border shadow-sm">
                    <h3 className="font-serif text-lg mb-2">Content</h3>
                    <p className="text-sm text-text-secondary">Manage Hero, About, and News sections.</p>
                </div>
                <div className="bg-white p-6 rounded-lg border border-border shadow-sm">
                    <h3 className="font-serif text-lg mb-2">Research</h3>
                    <p className="text-sm text-text-secondary">Update Themes, Labs, and Projects.</p>
                </div>
                <div className="bg-white p-6 rounded-lg border border-border shadow-sm">
                    <h3 className="font-serif text-lg mb-2">People</h3>
                    <p className="text-sm text-text-secondary">Manage Team profiles and Leadership.</p>
                </div>
            </div>
        </div>
    );
}
