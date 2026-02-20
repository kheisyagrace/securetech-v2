"use client";

import { useState, useEffect, useRef } from "react";
import DataTable from "@/components/admin/DataTable";
import Button from "@/components/ui/Button";
import { toast } from "sonner";
import api from "@/lib/api";
import Image from "next/image";
import { Upload } from "lucide-react";

interface Category {
    id: number;
    name: string;
}

interface ServiceExpert {
    id: number;
    category_id: number;
    category_name?: string;
    name: string;
    role: string;
    image_url: string;
    linkedin_url: string;
}

export default function AdminServiceExpertsPage() {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [data, setData] = useState<ServiceExpert[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [openModal, setOpenModal] = useState(false);
    const [editingItem, setEditingItem] = useState<ServiceExpert | null>(null);
    const [uploading, setUploading] = useState(false);

    const [formData, setFormData] = useState({
        category_id: "",
        name: "",
        role: "",
        image_url: "",
        linkedin_url: "",
    });

    const fetchData = async () => {
        try {
            setLoading(true);
            const [expertsRes, categoriesRes] = await Promise.all([
                api.get<any>(`/admin/service-experts`),
                api.get<any>(`/admin/categories`)
            ]);

            if (expertsRes.success && expertsRes.data) {
                setData(Array.isArray(expertsRes.data) ? expertsRes.data : []);
            }
            if (categoriesRes.success && categoriesRes.data) {
                setCategories(Array.isArray(categoriesRes.data) ? categoriesRes.data : []);
            }
        } catch (error) {
            console.error("Failed to fetch data:", error);
            toast.error("Failed to load experts or categories data");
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
            category_id: categories.length > 0 ? String(categories[0].id) : "",
            name: "",
            role: "",
            image_url: "",
            linkedin_url: "",
        });
        setOpenModal(true);
    };

    const handleEdit = (item: any) => {
        setEditingItem(item);
        setFormData({
            category_id: String(item.category_id) || "",
            name: item.name || "",
            role: item.role || "",
            image_url: item.image_url || "",
            linkedin_url: item.linkedin_url || "",
        });
        setOpenModal(true);
    };

    const handleDelete = async (item: ServiceExpert) => {
        if (!confirm("Are you sure you want to delete this expert?")) return;
        try {
            const result = await api.delete(`/admin/service-experts/${item.id}`);
            if (result.success) {
                toast.success("Expert deleted successfully");
                fetchData();
            } else {
                toast.error(result.error || "Failed to delete expert");
            }
        } catch (e: any) {
            toast.error(e.message || "An unexpected error occurred while deleting");
        }
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        try {
            setUploading(true);
            const uploadData = new FormData();
            uploadData.append("file", file);
            uploadData.append("type", "service-experts");

            const res = await fetch("/api/admin/upload", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("access_token")}`,
                },
                body: uploadData,
            });

            const data = await res.json();
            if (data.success && data.data?.url) {
                setFormData({ ...formData, image_url: data.data.url });
                toast.success("Image uploaded successfully");
            } else {
                toast.error(data.error || "Failed to upload image");
            }
        } catch (error) {
            console.error("Upload failed:", error);
            toast.error("Failed to upload image");
        } finally {
            setUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.category_id) {
            toast.error("Please select a service category");
            return;
        }

        const endpoint = editingItem
            ? `/admin/service-experts/${editingItem.id}`
            : `/admin/service-experts`;

        const payload = {
            ...formData,
            category_id: parseInt(formData.category_id)
        };

        try {
            const result = editingItem
                ? await api.put(endpoint, payload)
                : await api.post(endpoint, payload);

            if (result.success) {
                setOpenModal(false);
                toast.success(editingItem ? "Expert updated successfully" : "Expert created successfully");
                fetchData();
            } else {
                toast.error(result.error || "Failed to save expert");
            }
        } catch (error: any) {
            toast.error(error.message || "An unexpected error occurred");
        }
    };

    if (loading) return <div>Loading service experts...</div>;

    return (
        <div className="pb-20">
            <h1 className="font-serif text-3xl mb-8">Service Experts Management</h1>

            <DataTable
                title="Experts"
                data={data}
                columns={[
                    {
                        header: "Photo",
                        accessorKey: "image_url",
                        cell: (item) => (
                            <div className="w-10 h-10 rounded-full bg-gray-100 overflow-hidden relative">
                                {item.image_url ? (
                                    <Image src={item.image_url} alt={item.name} fill className="object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-400">?</div>
                                )}
                            </div>
                        )
                    },
                    { header: "Name", accessorKey: "name" },
                    { header: "Role", accessorKey: "role" },
                    { header: "Category", accessorKey: "category_name" },
                ]}
                onCreate={handleCreate}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            {openModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm overflow-y-auto pt-10 pb-10">
                    <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-2xl my-auto">
                        <h2 className="text-xl font-serif mb-6">{editingItem ? "Edit Expert" : "New Expert"}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">

                            {/* Image Upload Area */}
                            <div className="mb-6 flex gap-6 items-center">
                                <div className="w-24 h-24 rounded-full bg-slate-100 overflow-hidden relative border border-slate-200">
                                    {formData.image_url ? (
                                        <Image src={formData.image_url} alt="Preview" fill className="object-cover" />
                                    ) : (
                                        <div className="flex items-center justify-center w-full h-full text-slate-400">
                                            No Image
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1">
                                    <label className="block text-sm font-medium mb-2">Profile Photo</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        ref={fileInputRef}
                                        onChange={handleImageUpload}
                                    />
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => fileInputRef.current?.click()}
                                        disabled={uploading}
                                        className="flex items-center gap-2"
                                    >
                                        <Upload className="w-4 h-4" />
                                        {uploading ? "Uploading..." : "Upload Photo"}
                                    </Button>
                                    <p className="text-xs text-slate-500 mt-2">Recommended: Square format (1:1), max 5MB</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Expert Name *</label>
                                    <input
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        required
                                        placeholder="Dr. John Doe"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Role/Specialization *</label>
                                    <input
                                        value={formData.role}
                                        onChange={e => setFormData({ ...formData, role: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        required
                                        placeholder="Principal Consultant"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Service Category *</label>
                                    <select
                                        value={formData.category_id}
                                        onChange={e => setFormData({ ...formData, category_id: e.target.value })}
                                        className="w-full border p-2 rounded bg-white"
                                        required
                                    >
                                        <option value="" disabled>Select a category</option>
                                        {categories.map(cat => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">LinkedIn URL</label>
                                    <input
                                        value={formData.linkedin_url}
                                        onChange={e => setFormData({ ...formData, linkedin_url: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        placeholder="https://linkedin.com/in/username"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm text-slate-400 font-medium mb-1 mt-4">Manual Image URL (Optional)</label>
                                <input
                                    value={formData.image_url}
                                    onChange={e => setFormData({ ...formData, image_url: e.target.value })}
                                    className="w-full border border-slate-200 text-slate-500 p-2 rounded text-sm"
                                    placeholder="/uploads/service-experts/image.png"
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-6 border-t border-gray-100">
                                <Button variant="outline" type="button" onClick={() => setOpenModal(false)}>Cancel</Button>
                                <Button variant="solid" type="submit">Save Expert</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
