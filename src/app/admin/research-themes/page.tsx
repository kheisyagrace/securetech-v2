"use client";

import { useState, useEffect } from "react";
import DataTable from "@/components/admin/DataTable";
import Button from "@/components/ui/Button";
import { toast } from "sonner";
import api from "@/lib/api";

interface Theme {
    id: number;
    name: string;
    description: string;
    icon: string;
    color: string;
}

export default function AdminResearchThemesPage() {
    const [data, setData] = useState<Theme[]>([]);
    const [loading, setLoading] = useState(true);
    const [openModal, setOpenModal] = useState(false);
    const [editingItem, setEditingItem] = useState<Theme | null>(null);

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        icon: "atom",
        color: "#000000",
    });

    const fetchData = async () => {
        try {
            const result = await api.get<Theme[]>(`/research-themes`);
            if (result.success && result.data) {
                // The API currently returns { success: true, data: [...] } or just [...] depending on implementation?
                // Let's check api/research-themes/route.ts.
                // It returns successResponse(themesWithProjects) -> { success: true, data: ... }
                // Wait, result.data IS the data from ApiResponse<T>.
                // Wait, look at api.ts: `const data = await response.json(); return data;`
                // So result is { success: true, data: ... }
                // So result.data is the array of themes.
                setData(result.data);
            }
        } catch (error) {
            console.error("Failed to fetch themes:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleCreate = () => {
        setEditingItem(null);
        setFormData({ name: "", description: "", icon: "atom", color: "#000000" });
        setOpenModal(true);
    };

    const handleEdit = (item: Theme) => {
        setEditingItem(item);
        setFormData({
            name: item.name,
            description: item.description,
            icon: item.icon,
            color: item.color,
        });
        setOpenModal(true);
    };

    const handleDelete = async (item: Theme) => {
        if (!confirm("Delete this theme?")) return;
        try {
            const result = await api.delete(`/admin/research-themes/${item.id}`);
            if (result.success) {
                toast.success("Theme deleted successfully");
                fetchData();
            } else {
                toast.error(result.error || "Failed to delete theme");
            }
        } catch (e) {
            toast.error("Failed to delete theme");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const endpoint = editingItem
            ? `/admin/research-themes/${editingItem.id}`
            : `/admin/research-themes`;

        try {
            const result = editingItem
                ? await api.put(endpoint, formData)
                : await api.post(endpoint, formData);

            if (result.success) {
                setOpenModal(false);
                toast.success(editingItem ? "Theme updated successfully" : "Theme created successfully");
                fetchData();
            } else {
                toast.error(result.error || "Failed to save topic");
            }
        } catch (error) {
            toast.error("Failed to save theme");
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <h1 className="font-serif text-3xl mb-8">Research Themes</h1>

            <DataTable
                title="Themes"
                data={data}
                columns={[
                    { header: "ID", accessorKey: "id" },
                    { header: "Name", accessorKey: "name" },
                    { header: "Icon", accessorKey: "icon" },
                    {
                        header: "Color", accessorKey: "color", cell: (item) => (
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }}></div>
                                {item.color}
                            </div>
                        )
                    }
                ]}
                onCreate={handleCreate}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            {openModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <div className="bg-white p-8 rounded-lg shadow-xl w-full">
                        <h2 className="text-xl font-serif mb-6">{editingItem ? "Edit Theme" : "New Theme"}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Name</label>
                                <input
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full border p-2 rounded"
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Icon Key (Lucide)</label>
                                    <input
                                        value={formData.icon}
                                        onChange={e => setFormData({ ...formData, icon: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        placeholder="e.g. brain, atom"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Color</label>
                                    <input
                                        type="color"
                                        value={formData.color}
                                        onChange={e => setFormData({ ...formData, color: e.target.value })}
                                        className="w-full border p-2 rounded h-10"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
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
