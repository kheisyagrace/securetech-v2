"use client";

import { useState, useEffect } from "react";
import DataTable from "@/components/admin/DataTable";
import Button from "@/components/ui/Button";
import { toast } from "sonner";
import api from "@/lib/api";
import { Check, X } from "lucide-react";

interface Category {
    id: number;
    name: string;
    slug: string;
    description: string;
    is_active: boolean;
    display_order: number;
    show_experts: boolean;
}

export default function AdminCategoriesPage() {
    const [data, setData] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [openModal, setOpenModal] = useState(false);
    const [editingItem, setEditingItem] = useState<Category | null>(null);

    const [formData, setFormData] = useState({
        name: "",
        slug: "",
        description: "",
        logo_url: "",
        is_active: true,
        display_order: 0,
        show_experts: true,
    });

    const fetchData = async () => {
        try {
            setLoading(true);
            const result = await api.get<any>(`/admin/categories`);
            if (result.success && result.data) {
                setData(Array.isArray(result.data) ? result.data : []);
            }
        } catch (error) {
            console.error("Failed to fetch categories:", error);
            toast.error("Failed to load categories");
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
            name: "",
            slug: "",
            description: "",
            logo_url: "",
            is_active: true,
            display_order: 0,
            show_experts: true,
        });
        setOpenModal(true);
    };

    const handleEdit = (item: any) => {
        setEditingItem(item);
        setFormData({
            name: item.name || "",
            slug: item.slug || "",
            description: item.description || "",
            logo_url: item.logo_url || "",
            is_active: item.is_active !== undefined ? Boolean(item.is_active) : true,
            display_order: item.display_order || 0,
            show_experts: item.show_experts !== undefined ? Boolean(item.show_experts) : true,
        });
        setOpenModal(true);
    };

    const handleDelete = async (item: Category) => {
        if (!confirm("Are you sure you want to delete this category/partner?")) return;
        try {
            const result = await api.delete(`/admin/categories/${item.id}`);
            if (result.success) {
                toast.success("Category deleted successfully");
                fetchData();
            } else {
                toast.error(result.error || "Failed to delete category");
            }
        } catch (e: any) {
            toast.error(e.message || "An unexpected error occurred while deleting");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        let currentSlug = formData.slug.trim();
        if (!currentSlug && formData.name) {
            currentSlug = formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
        }

        const endpoint = editingItem
            ? `/admin/categories/${editingItem.id}`
            : `/admin/categories`;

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
                toast.success(editingItem ? "Category updated successfully" : "Category created successfully");
                fetchData();
            } else {
                toast.error(result.error || "Failed to save category");
            }
        } catch (error: any) {
            toast.error(error.message || "An unexpected error occurred");
        }
    };

    if (loading) return <div>Loading categories...</div>;

    return (
        <div className="pb-20">
            <h1 className="font-serif text-3xl mb-8">Service Categories & Partners</h1>

            <DataTable
                title="Categories"
                data={data}
                columns={[
                    { header: "Order", accessorKey: "display_order" },
                    { header: "Name", accessorKey: "name" },
                    { header: "Slug", accessorKey: "slug" },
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
                    <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-2xl my-auto">
                        <h2 className="text-xl font-serif mb-6">{editingItem ? "Edit Category" : "New Category"}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Name *</label>
                                    <input
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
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
                                        placeholder="e.g. comptia"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Logo URL (Optional)</label>
                                    <input
                                        value={formData.logo_url}
                                        onChange={e => setFormData({ ...formData, logo_url: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        placeholder="/images/logos/comptia.png"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Display Order</label>
                                    <input
                                        type="number"
                                        value={formData.display_order}
                                        onChange={e => setFormData({ ...formData, display_order: Number(e.target.value) })}
                                        className="w-full border p-2 rounded"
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

                            <div className="flex gap-6 mt-4 mb-2">
                                <div className="flex items-center gap-2">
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
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id="show_experts"
                                        checked={formData.show_experts}
                                        onChange={e => setFormData({ ...formData, show_experts: e.target.checked })}
                                        className="w-4 h-4 text-accent border-gray-300 rounded focus:ring-accent"
                                    />
                                    <label htmlFor="show_experts" className="text-sm font-medium cursor-pointer">
                                        Show Experts Section
                                    </label>
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 pt-6 border-t border-gray-100">
                                <Button variant="outline" type="button" onClick={() => setOpenModal(false)}>Cancel</Button>
                                <Button variant="solid" type="submit">Save Category</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
