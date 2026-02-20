"use client";

import { useState, useEffect } from "react";
import DataTable from "@/components/admin/DataTable";
import Button from "@/components/ui/Button";
import { toast } from "sonner";
import api from "@/lib/api";
import { Check, X } from "lucide-react";

interface Service {
    id: number;
    title: string;
    slug: string;
    description: string;
    icon: string;
    category_id: number | null;
    category_name?: string;
    features: string[];
    difficulty: string;
    overview: string;
    curriculum: string[];
    price_sgu: number | null;
    price_public: number | null;
    schedule_date: string;
    exam_date: string;
    registration_deadline: string;
    whatsapp_contact: string;
    email_contact: string;
    is_active: boolean;
    display_order: number;
}

export default function AdminServicesPage() {
    const [data, setData] = useState<Service[]>([]);
    const [categories, setCategories] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [openModal, setOpenModal] = useState(false);
    const [editingItem, setEditingItem] = useState<Service | null>(null);

    const [formData, setFormData] = useState({
        title: "",
        slug: "",
        description: "",
        icon: "Briefcase",
        category_id: "",
        difficulty: "Beginner",
        overview: "",
        features: "",
        curriculum: "",
        price_sgu: "",
        price_public: "",
        schedule_date: "",
        exam_date: "",
        registration_deadline: "",
        whatsapp_contact: "",
        email_contact: "",
        is_active: true,
        display_order: 0,
    });

    const fetchData = async () => {
        try {
            setLoading(true);
            const [servicesRes, categoriesRes] = await Promise.all([
                api.get<any>(`/admin/services`),
                api.get<any>(`/admin/categories`)
            ]);

            if (servicesRes.success && servicesRes.data) {
                setData(Array.isArray(servicesRes.data) ? servicesRes.data : []);
            }
            if (categoriesRes.success && categoriesRes.data) {
                setCategories(Array.isArray(categoriesRes.data) ? categoriesRes.data : []);
            }
        } catch (error) {
            console.error("Failed to fetch services:", error);
            toast.error("Failed to load services");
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
            icon: "Briefcase",
            category_id: categories.length > 0 ? categories[0].id.toString() : "",
            difficulty: "Beginner",
            overview: "",
            features: "",
            curriculum: "",
            price_sgu: "",
            price_public: "",
            schedule_date: "",
            exam_date: "",
            registration_deadline: "",
            whatsapp_contact: "",
            email_contact: "",
            is_active: true,
            display_order: 0,
        });
        setOpenModal(true);
    };

    const handleEdit = (item: any) => {
        setEditingItem(item);

        let parsedFeatures = "";
        let parsedCurriculum = "";

        try { parsedFeatures = item.features ? (Array.isArray(item.features) ? item.features.join("\n") : JSON.parse(item.features).join("\n")) : ""; } catch (e) { }
        try { parsedCurriculum = item.curriculum ? (Array.isArray(item.curriculum) ? item.curriculum.join("\n") : JSON.parse(item.curriculum).join("\n")) : ""; } catch (e) { }

        setFormData({
            title: item.title || "",
            slug: item.slug || "",
            description: item.description || "",
            icon: item.icon || "Briefcase",
            category_id: item.category_id?.toString() || "",
            difficulty: item.difficulty || "Beginner",
            overview: item.overview || "",
            features: parsedFeatures,
            curriculum: parsedCurriculum,
            price_sgu: item.price_sgu?.toString() || "",
            price_public: item.price_public?.toString() || "",
            schedule_date: item.schedule_date || "",
            exam_date: item.exam_date || "",
            registration_deadline: item.registration_deadline || "",
            whatsapp_contact: item.whatsapp_contact || "",
            email_contact: item.email_contact || "",
            is_active: item.is_active !== undefined ? Boolean(item.is_active) : true,
            display_order: item.display_order || 0,
        });
        setOpenModal(true);
    };

    const handleDelete = async (item: Service) => {
        if (!confirm("Are you sure you want to delete this service?")) return;
        try {
            const result = await api.delete(`/admin/services/${item.id}`);
            if (result.success) {
                toast.success("Service deleted successfully");
                fetchData();
            } else {
                toast.error(result.error || "Failed to delete service");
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
            ? `/admin/services/${editingItem.id}`
            : `/admin/services`;

        const payload = {
            ...formData,
            slug: currentSlug,
            display_order: Number(formData.display_order),
            category_id: formData.category_id ? Number(formData.category_id) : null,
            price_sgu: formData.price_sgu ? Number(formData.price_sgu) : null,
            price_public: formData.price_public ? Number(formData.price_public) : null,
            features: formData.features.split("\n").filter(f => f.trim() !== ""),
            curriculum: formData.curriculum.split("\n").filter(f => f.trim() !== ""),
        };

        try {
            const result = editingItem
                ? await api.put(endpoint, payload)
                : await api.post(endpoint, payload);

            if (result.success) {
                setOpenModal(false);
                toast.success(editingItem ? "Service updated successfully" : "Service created successfully");
                fetchData();
            } else {
                toast.error(result.error || "Failed to save service");
            }
        } catch (error: any) {
            toast.error(error.message || "An unexpected error occurred");
        }
    };

    if (loading) return <div>Loading services...</div>;

    return (
        <div className="pb-20">
            <h1 className="font-serif text-3xl mb-8">Services Management</h1>

            <DataTable
                title="Services"
                data={data}
                columns={[
                    { header: "Order", accessorKey: "display_order" },
                    { header: "Title", accessorKey: "title" },
                    { header: "Category", accessorKey: "category_name" },
                    { header: "Difficulty", accessorKey: "difficulty" },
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
                        <h2 className="text-xl font-serif mb-6">{editingItem ? "Edit Service" : "New Service"}</h2>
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
                                        placeholder="e.g. secure-network"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-4 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Category / Partner</label>
                                    <select
                                        value={formData.category_id}
                                        onChange={e => setFormData({ ...formData, category_id: e.target.value })}
                                        className="w-full border p-2 rounded bg-white"
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map(c => (
                                            <option key={c.id} value={c.id}>{c.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Difficulty</label>
                                    <select
                                        value={formData.difficulty}
                                        onChange={e => setFormData({ ...formData, difficulty: e.target.value })}
                                        className="w-full border p-2 rounded bg-white"
                                    >
                                        <option value="Beginner">Beginner</option>
                                        <option value="Intermediate">Intermediate</option>
                                        <option value="Advanced">Advanced</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Icon (Lucide)</label>
                                    <input
                                        value={formData.icon}
                                        onChange={e => setFormData({ ...formData, icon: e.target.value })}
                                        className="w-full border p-2 rounded"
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
                                <label className="block text-sm font-medium mb-1">Short Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full border p-2 rounded h-16"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Detailed Overview</label>
                                <textarea
                                    value={formData.overview}
                                    onChange={e => setFormData({ ...formData, overview: e.target.value })}
                                    className="w-full border p-2 rounded h-24"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Features (One per line)</label>
                                    <textarea
                                        value={formData.features}
                                        onChange={e => setFormData({ ...formData, features: e.target.value })}
                                        className="w-full border p-2 rounded h-32"
                                        placeholder="Feature 1&#10;Feature 2"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Curriculum Modules (One per line)</label>
                                    <textarea
                                        value={formData.curriculum}
                                        onChange={e => setFormData({ ...formData, curriculum: e.target.value })}
                                        className="w-full border p-2 rounded h-32"
                                        placeholder="Module 1: Title&#10;Module 2: Title"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Price (SGU Academician)</label>
                                    <input
                                        type="number"
                                        value={formData.price_sgu}
                                        onChange={e => setFormData({ ...formData, price_sgu: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        placeholder="10500000"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Price (Public / Non-SGU)</label>
                                    <input
                                        type="number"
                                        value={formData.price_public}
                                        onChange={e => setFormData({ ...formData, price_public: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        placeholder="11000000"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Training Schedule Date</label>
                                    <input
                                        value={formData.schedule_date}
                                        onChange={e => setFormData({ ...formData, schedule_date: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        placeholder="e.g. 15 Jan - 20 Jan 2026"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Exam Date</label>
                                    <input
                                        value={formData.exam_date}
                                        onChange={e => setFormData({ ...formData, exam_date: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        placeholder="TBA"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Registration Deadline</label>
                                    <input
                                        value={formData.registration_deadline}
                                        onChange={e => setFormData({ ...formData, registration_deadline: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        placeholder="e.g. 10 Jan 2026"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">WhatsApp Contact</label>
                                    <input
                                        value={formData.whatsapp_contact}
                                        onChange={e => setFormData({ ...formData, whatsapp_contact: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        placeholder="+6281234567890"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Email Contact</label>
                                    <input
                                        value={formData.email_contact}
                                        onChange={e => setFormData({ ...formData, email_contact: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        placeholder="training@sgu.ac.id"
                                    />
                                </div>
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
                                <Button variant="solid" type="submit">Save Service</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
