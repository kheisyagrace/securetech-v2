"use client";

import { useState, useEffect } from "react";
import DataTable from "@/components/admin/DataTable";
import Button from "@/components/ui/Button";
import { toast } from "sonner";
import api from "@/lib/api";

interface Hero {
    id: number;
    title: string;
    mission_statement: string;
    tagline: string;
    is_active: boolean;
}

export default function AdminHeroPage() {
    const [data, setData] = useState<Hero[]>([]);
    const [loading, setLoading] = useState(true);
    const [openModal, setOpenModal] = useState(false);
    const [editingItem, setEditingItem] = useState<Hero | null>(null);

    const [formData, setFormData] = useState({
        title: "",
        mission_statement: "",
        tagline: "",
    });

    const fetchHeroes = async () => {
        try {
            const result = await api.get<Hero[]>(`/admin/heroes`);
            if (result.success && result.data) {
                setData(result.data);
            }
        } catch (error) {
            console.error("Failed to fetch heroes:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHeroes();
    }, []);

    const handleCreate = () => {
        setEditingItem(null);
        setFormData({ title: "", mission_statement: "", tagline: "" });
        setOpenModal(true);
    };

    const handleEdit = (item: Hero) => {
        setEditingItem(item);
        setFormData({
            title: item.title,
            mission_statement: item.mission_statement,
            tagline: item.tagline,
        });
        setOpenModal(true);
    };

    const handleDelete = async (item: Hero) => {
        if (!confirm("Are you sure you want to delete this hero section?")) return;

        try {
            const result = await api.delete(`/admin/heroes/${item.id}`);
            if (result.success) {
                toast.success("Hero section deleted successfully");
                fetchHeroes();
            } else {
                toast.error(result.error || "Failed to delete hero section");
            }
        } catch (e) {
            toast.error("Failed to delete hero section");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const endpoint = editingItem
            ? `/admin/heroes/${editingItem.id}`
            : `/admin/heroes`;

        try {
            const result = editingItem
                ? await api.put(endpoint, formData)
                : await api.post(endpoint, formData);

            if (result.success) {
                setOpenModal(false);
                toast.success(editingItem ? "Hero section updated successfully" : "Hero section created successfully");
                fetchHeroes();
            } else {
                toast.error(result.error || "Failed to save");
            }
        } catch (error) {
            toast.error("Failed to save hero section");
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <h1 className="font-serif text-3xl mb-8">Hero Management</h1>

            <DataTable
                title="Hero Sections"
                data={data}
                columns={[
                    { header: "ID", accessorKey: "id" },
                    { header: "Title", accessorKey: "title" },
                    { header: "Tagline", accessorKey: "tagline" },
                    { header: "Active", accessorKey: "is_active", cell: (item) => item.is_active ? "Yes" : "No" }
                ]}
                onCreate={handleCreate}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            {/* Simple Modal */}
            {openModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <div className="bg-white p-8 rounded-lg shadow-xl w-full">
                        <h2 className="text-xl font-serif mb-6">{editingItem ? "Edit Hero" : "New Hero"}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Title</label>
                                <input
                                    value={formData.title}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full border p-2 rounded"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Tagline</label>
                                <input
                                    value={formData.tagline}
                                    onChange={e => setFormData({ ...formData, tagline: e.target.value })}
                                    className="w-full border p-2 rounded"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Mission Statement</label>
                                <textarea
                                    value={formData.mission_statement}
                                    onChange={e => setFormData({ ...formData, mission_statement: e.target.value })}
                                    className="w-full border p-2 rounded h-24"
                                    required
                                />
                            </div>
                            <div className="flex justify-end gap-3 mt-6">
                                <Button variant="outline" type="button" onClick={() => setOpenModal(false)}>
                                    Cancel
                                </Button>
                                <Button variant="solid" type="submit">
                                    Save
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
