"use client";

import { useState, useEffect } from "react";
import DataTable from "@/components/admin/DataTable";
import Button from "@/components/ui/Button";
import { toast } from "sonner";
import api from "@/lib/api";

interface Announcement {
    id: number;
    title: string;
    text: string;
    link_url: string | null;
    link_label: string;
    start_date: string;
    end_date: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export default function AdminAnnouncementsPage() {
    const [data, setData] = useState<Announcement[]>([]);
    const [loading, setLoading] = useState(true);
    const [openModal, setOpenModal] = useState(false);
    const [editingItem, setEditingItem] = useState<Announcement | null>(null);

    const [formData, setFormData] = useState({
        title: "📢 Pengumuman",
        text: "",
        link_url: "",
        link_label: "Lihat selengkapnya",
        start_date: "",
        end_date: "",
        is_active: true,
    });

    const fetchData = async () => {
        try {
            const result = await api.get<Announcement[]>(`/admin/announcements`);
            if (result.success && result.data) {
                setData(result.data);
            } else {
                toast.error(result.error || "Failed to fetch announcements");
            }
        } catch (error) {
            console.error("Failed to fetch announcements:", error);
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
            title: "📢 Pengumuman",
            text: "",
            link_url: "",
            link_label: "Lihat selengkapnya",
            start_date: "",
            end_date: "",
            is_active: true,
        });
        setOpenModal(true);
    };

    const handleEdit = (item: Announcement) => {
        setEditingItem(item);
        setFormData({
            title: item.title || "📢 Pengumuman",
            text: item.text || "",
            link_url: item.link_url || "",
            link_label: item.link_label || "Lihat selengkapnya",
            start_date: item.start_date ? new Date(item.start_date).toISOString().slice(0, 16) : "",
            end_date: item.end_date ? new Date(item.end_date).toISOString().slice(0, 16) : "",
            is_active: item.is_active ?? true,
        });
        setOpenModal(true);
    };

    const handleDelete = async (item: Announcement) => {
        if (!confirm("Delete this announcement?")) return;
        try {
            const result = await api.delete(`/admin/announcements/${item.id}`);
            if (result.success) {
                toast.success("Announcement deleted successfully");
                fetchData();
            } else {
                toast.error(result.error || "Failed to delete announcement");
            }
        } catch (e) {
            toast.error("Failed to delete announcement");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const endpoint = editingItem
            ? `/admin/announcements/${editingItem.id}`
            : `/admin/announcements`;

        const payload = {
            ...formData,
            start_date: formData.start_date ? new Date(formData.start_date).toISOString() : null,
            end_date: formData.end_date ? new Date(formData.end_date).toISOString() : null,
        };

        try {
            const result = editingItem
                ? await api.put(endpoint, payload)
                : await api.post(endpoint, payload);

            if (result.success) {
                setOpenModal(false);
                toast.success(editingItem ? "Announcement updated" : "Announcement created");
                fetchData();
            } else {
                toast.error(result.error || "Failed to save");
            }
        } catch (error: any) {
            toast.error(error.message || "Failed to save changes");
        }
    };

    const isCurrentlyActive = (item: Announcement) => {
        const now = new Date();
        const start = new Date(item.start_date);
        const end = new Date(item.end_date);
        return item.is_active && start <= now && end >= now;
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="pb-20">
            <h1 className="font-serif text-3xl mb-8">Announcements Management</h1>

            <DataTable
                title="Announcements"
                data={data}
                columns={[
                    { header: "Title", accessorKey: "title" },
                    {
                        header: "Text",
                        accessorKey: "text",
                        cell: (item) => (
                            <span className="block max-w-[250px] truncate" title={item.text}>
                                {item.text}
                            </span>
                        )
                    },
                    {
                        header: "Status",
                        accessorKey: "is_active",
                        cell: (item) => (
                            <span className={`px-2 py-1 rounded text-xs font-bold ${isCurrentlyActive(item)
                                ? 'bg-green-100 text-green-800'
                                : item.is_active
                                    ? 'bg-blue-100 text-blue-800'
                                    : 'bg-gray-100 text-gray-600'
                                }`}>
                                {isCurrentlyActive(item) ? '🟢 Live' : item.is_active ? '⏳ Scheduled' : '⏸ Inactive'}
                            </span>
                        )
                    },
                    {
                        header: "Period",
                        accessorKey: "start_date",
                        cell: (item) => (
                            <span className="text-xs text-text-secondary">
                                {item.start_date ? new Date(item.start_date).toLocaleDateString('id-ID') : '-'}
                                {' → '}
                                {item.end_date ? new Date(item.end_date).toLocaleDateString('id-ID') : '-'}
                            </span>
                        )
                    },
                ]}
                onCreate={handleCreate}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            {openModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm overflow-y-auto py-10">
                    <div className="bg-white p-8 rounded-lg shadow-xl w-full my-auto mx-4 max-h-[90vh] overflow-y-auto">
                        <h2 className="text-xl font-serif mb-6">{editingItem ? "Edit Announcement" : "New Announcement"}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Label (Static Text)</label>
                                <input
                                    value={formData.title}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full border p-2 rounded"
                                    placeholder="📢 Pengumuman"
                                />
                                <p className="text-xs text-gray-500 mt-1">Teks statis di sisi kiri bar</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Announcement Text *</label>
                                <textarea
                                    value={formData.text}
                                    onChange={e => setFormData({ ...formData, text: e.target.value })}
                                    className="w-full border p-2 rounded h-20"
                                    placeholder="Teks yang akan berjalan di announcement bar..."
                                    required
                                />
                                <p className="text-xs text-gray-500 mt-1">Teks yang akan berjalan (marquee) di bar</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Link URL</label>
                                    <input
                                        value={formData.link_url}
                                        onChange={e => setFormData({ ...formData, link_url: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        placeholder="/magang atau https://..."
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Link Label</label>
                                    <input
                                        value={formData.link_label}
                                        onChange={e => setFormData({ ...formData, link_label: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        placeholder="Lihat selengkapnya"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Start Date *</label>
                                    <input
                                        type="datetime-local"
                                        value={formData.start_date}
                                        onChange={e => setFormData({ ...formData, start_date: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">End Date *</label>
                                    <input
                                        type="datetime-local"
                                        value={formData.end_date}
                                        onChange={e => setFormData({ ...formData, end_date: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="is_active"
                                    checked={formData.is_active}
                                    onChange={e => setFormData({ ...formData, is_active: e.target.checked })}
                                    className="w-4 h-4"
                                />
                                <label htmlFor="is_active" className="text-sm font-medium">Active</label>
                            </div>

                            <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
                                <Button variant="outline" type="button" onClick={() => setOpenModal(false)}>Cancel</Button>
                                <Button variant="solid" type="submit">
                                    {editingItem ? 'Update' : 'Create'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
