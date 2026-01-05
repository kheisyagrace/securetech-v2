"use client";

import { useState, useEffect } from "react";
import DataTable from "@/components/admin/DataTable";
import Button from "@/components/ui/Button";
import { toast } from "sonner";
import api from "@/lib/api";

interface TeamMember {
    id: number;
    full_name: string;
    role: string;
    title: string;
    bio: string;
    email: string;
}

export default function AdminTeamPage() {
    const [data, setData] = useState<TeamMember[]>([]);
    const [loading, setLoading] = useState(true);
    const [openModal, setOpenModal] = useState(false);
    const [editingItem, setEditingItem] = useState<TeamMember | null>(null);

    const [formData, setFormData] = useState({
        full_name: "",
        role: "researcher",
        title: "",
        bio: "",
        email: "",
    });

    const fetchData = async () => {
        try {
            const result = await api.get<TeamMember[]>(`/team`);
            if (result.success && result.data) {
                setData(result.data);
            }
        } catch (error) {
            console.error("Failed to fetch team:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleCreate = () => {
        setEditingItem(null);
        setFormData({ full_name: "", role: "researcher", title: "", bio: "", email: "" });
        setOpenModal(true);
    };

    const handleEdit = (item: TeamMember) => {
        setEditingItem(item);
        setFormData({
            full_name: item.full_name,
            role: item.role,
            title: item.title,
            bio: item.bio,
            email: item.email,
        });
        setOpenModal(true);
    };

    const handleDelete = async (item: TeamMember) => {
        if (!confirm("Delete this team member?")) return;
        try {
            const result = await api.delete(`/admin/team-members/${item.id}`);
            if (result.success) {
                toast.success("Team member deleted successfully");
                fetchData();
            } else {
                toast.error(result.error || "Failed to delete member");
            }
        } catch (e) {
            toast.error("Failed to delete member");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const endpoint = editingItem
            ? `/admin/team-members/${editingItem.id}`
            : `/admin/team-members`;

        try {
            const result = editingItem
                ? await api.put(endpoint, formData)
                : await api.post(endpoint, formData);

            if (result.success) {
                setOpenModal(false);
                toast.success(editingItem ? "Team member updated successfully" : "Team member added successfully");
                fetchData();
            } else {
                toast.error(result.error || "Failed to save member");
            }
        } catch (error) {
            toast.error("Failed to save member");
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <h1 className="font-serif text-3xl mb-8">Team Management</h1>

            <DataTable
                title="Team Members"
                data={data}
                columns={[
                    { header: "Name", accessorKey: "full_name" },
                    { header: "Role", accessorKey: "role", cell: (item) => <span className="capitalize">{item.role}</span> },
                    { header: "Title", accessorKey: "title" },
                    { header: "Email", accessorKey: "email" },
                ]}
                onCreate={handleCreate}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            {openModal && (
                <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <div className="bg-white p-8 rounded-lg shadow-xl w-full overflow-y-auto max-h-[90vh]">
                        <h2 className="text-xl font-serif mb-6">{editingItem ? "Edit Member" : "New Member"}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Full Name</label>
                                <input
                                    value={formData.full_name}
                                    onChange={e => setFormData({ ...formData, full_name: e.target.value })}
                                    className="w-full border p-2 rounded"
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Role</label>
                                    <select
                                        value={formData.role}
                                        onChange={e => setFormData({ ...formData, role: e.target.value })}
                                        className="w-full border p-2 rounded bg-white"
                                    >
                                        <option value="director">Director</option>
                                        <option value="lead_researcher">Lead Researcher</option>
                                        <option value="researcher">Researcher</option>
                                        <option value="faculty">Faculty</option>
                                        <option value="staff">Staff</option>
                                        <option value="student">Student</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Title</label>
                                    <input
                                        value={formData.title}
                                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        placeholder="e.g. PhD Candidate"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Email</label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full border p-2 rounded"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Bio</label>
                                <textarea
                                    value={formData.bio}
                                    onChange={e => setFormData({ ...formData, bio: e.target.value })}
                                    className="w-full border p-2 rounded h-24"
                                />
                            </div>
                            <div className="flex justify-end gap-3 mt-6">
                                <Button variant="outline" type="button" onClick={() => setOpenModal(false)}>Cancel</Button>
                                <Button variant="solid" type="submit">Save</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
