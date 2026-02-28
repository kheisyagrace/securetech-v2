"use client";

import { useState, useEffect } from "react";
import DataTable from "@/components/admin/DataTable";
import Button from "@/components/ui/Button";
import { toast } from "sonner";
import api from "@/lib/api";
import { Check, X } from "lucide-react";

interface EducationProgram {
    id: number;
    title: string;
    slug: string;
    description: string;
    program_type: string;
    duration: string;
    level: string;
    instructor: string;
    url: string;
    is_active: boolean;
    display_order: number;
}

export default function AdminEducationPage() {
    const [data, setData] = useState<EducationProgram[]>([]);
    const [loading, setLoading] = useState(true);
    const [openModal, setOpenModal] = useState(false);
    const [editingItem, setEditingItem] = useState<EducationProgram | null>(null);

    const [formData, setFormData] = useState({
        title: "",
        slug: "",
        description: "",
        program_type: "Bachelor",
        duration: "",
        level: "beginner",
        instructor: "",
        url: "",
        is_active: true,
        display_order: 0,
    });

    const fetchData = async () => {
        try {
            setLoading(true);
            const result = await api.get<any>(`/admin/education`);
            if (result.success && result.data) {
                setData(Array.isArray(result.data) ? result.data : []);
            }
        } catch (error) {
            console.error("Failed to fetch education programs:", error);
            toast.error("Failed to load programs");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleCreate = () => {
        setEditingItem(null);
        setFormData({
            title: "",
            slug: "",
            description: "",
            program_type: "Bachelor",
            duration: "",
            level: "beginner",
            instructor: "",
            url: "",
            is_active: true,
            display_order: 0,
        });
        setOpenModal(true);
    };

    const handleEdit = (item: any) => {
        setEditingItem(item);
        setFormData({
            title: item.title || "",
            slug: item.slug || "",
            description: item.description || "",
            program_type: item.program_type || "Bachelor",
            duration: item.duration || "",
            level: item.level || "beginner",
            instructor: item.instructor || "",
            url: item.url || "",
            is_active: item.is_active !== undefined ? Boolean(item.is_active) : true,
            display_order: item.display_order || 0,
        });
        setOpenModal(true);
    };

    const handleDelete = async (item: EducationProgram) => {
        if (!confirm("Are you sure you want to delete this program?")) return;
        try {
            const result = await api.delete(`/admin/education/${item.id}`);
            if (result.success) {
                toast.success("Program deleted successfully");
                fetchData();
            } else {
                toast.error(result.error || "Failed to delete program");
            }
        } catch (e) {
            toast.error("An unexpected error occurred while deleting");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Auto-generate slug from title if empty
        let currentSlug = formData.slug.trim();
        if (!currentSlug && formData.title) {
            currentSlug = formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
        }

        const endpoint = editingItem
            ? `/admin/education/${editingItem.id}`
            : `/admin/education`;

        const payload = {
            ...formData,
            slug: currentSlug,
            display_order: Number(formData.display_order),
        };

        try {
            const result = editingItem
                ? await api.put(endpoint, payload)
                : await api.post(endpoint, payload);

            if (result.success) {
                setOpenModal(false);
                toast.success(editingItem ? "Program updated successfully" : "Program created successfully");
                fetchData();
            } else {
                toast.error(result.error || "Failed to save program");
            }
        } catch (error: any) {
            toast.error(error.message || "An unexpected error occurred");
        }
    };

    if (loading) return <div>Loading programs...</div>;

    return (
        <div className="pb-20">
            <h1 className="font-serif text-3xl mb-8">Education & Training Management</h1>

            <DataTable
                title="Education Programs"
                data={data}
                columns={[
                    { header: "Order", accessorKey: "display_order" },
                    { header: "Title", accessorKey: "title" },
                    { header: "Type", accessorKey: "program_type", cell: (item) => <span className="capitalize">{item.program_type}</span> },
                    { header: "Level", accessorKey: "level", cell: (item) => <span className="capitalize">{item.level}</span> },
                    {
                        header: "Active", accessorKey: "is_active", cell: (item) => (
                            item.is_active ? <Check className="w-5 h-5 text-green-500" /> : <X className="w-5 h-5 text-red-500" />
                        )
                    },
                ]}
                onCreate={handleCreate}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            {openModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm overflow-y-auto pt-10 pb-10">
                    <div className="bg-white p-8 rounded-lg shadow-xl w-full my-auto">
                        <h2 className="text-xl font-serif mb-6">{editingItem ? "Edit Program" : "New Program"}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Title *</label>
                                    <input
                                        value={formData.title}
                                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Slug (auto-generated if empty)</label>
                                    <input
                                        value={formData.slug}
                                        onChange={e => setFormData({ ...formData, slug: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        placeholder="e.g. ethical-hacking-101"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Program Type</label>
                                    <select
                                        value={formData.program_type}
                                        onChange={e => setFormData({ ...formData, program_type: e.target.value })}
                                        className="w-full border p-2 rounded bg-white"
                                    >
                                        <option value="Bachelor">Bachelor (S1)</option>
                                        <option value="Master">Master (S2)</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Level</label>
                                    <select
                                        value={formData.level}
                                        onChange={e => setFormData({ ...formData, level: e.target.value })}
                                        className="w-full border p-2 rounded bg-white"
                                    >
                                        <option value="beginner">Beginner</option>
                                        <option value="intermediate">Intermediate</option>
                                        <option value="advanced">Advanced</option>
                                        <option value="all">All Levels</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Display Order</label>
                                    <input
                                        type="number"
                                        list="order-suggestions"
                                        value={formData.display_order}
                                        onChange={e => setFormData({ ...formData, display_order: Number(e.target.value) })}
                                        className="w-full border p-2 rounded"
                                        placeholder="Enter order number"
                                    />
                                    <datalist id="order-suggestions">
                                        {Array.from(new Set(data.map(item => item.display_order))).sort((a, b) => a - b).map(order => (
                                            <option key={order} value={order} />
                                        ))}
                                    </datalist>
                                    <p className="text-xs text-gray-500 mt-1">
                                        Existing orders: {Array.from(new Set(data.map(item => item.display_order))).sort((a, b) => a - b).join(', ') || 'None'}
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Duration</label>
                                    <input
                                        value={formData.duration}
                                        onChange={e => setFormData({ ...formData, duration: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        placeholder="e.g. 12 Weeks, 2 Days"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Instructor</label>
                                    <input
                                        value={formData.instructor}
                                        onChange={e => setFormData({ ...formData, instructor: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        placeholder="Dr. John Doe"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">External Link (Registration / Details URL)</label>
                                <input
                                    type="url"
                                    value={formData.url}
                                    onChange={e => setFormData({ ...formData, url: e.target.value })}
                                    className="w-full border p-2 rounded"
                                    placeholder="https://example.com/register"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full border p-2 rounded h-24"
                                    required
                                />
                            </div>

                            <div className="flex items-center gap-2 mt-4 mb-2">
                                <input
                                    type="checkbox"
                                    id="is_active"
                                    checked={formData.is_active}
                                    onChange={e => setFormData({ ...formData, is_active: e.target.checked })}
                                    className="w-4 h-4 text-accent border-gray-300 rounded focus:ring-accent"
                                />
                                <label htmlFor="is_active" className="text-sm font-medium cursor-pointer">
                                    Active (visible to public)
                                </label>
                            </div>

                            <div className="flex justify-end gap-3 pt-6 border-t border-gray-100">
                                <Button variant="outline" type="button" onClick={() => setOpenModal(false)}>Cancel</Button>
                                <Button variant="solid" type="submit">Save Program</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
