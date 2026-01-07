"use client";

import { useState, useEffect, lazy, Suspense } from "react";
import DataTable from "@/components/admin/DataTable";
import Button from "@/components/ui/Button";
import { toast } from "sonner";
import api from "@/lib/api";

// Dynamically import RichTextEditor to avoid SSR issues
const RichTextEditor = lazy(() => import("@/components/editor/RichTextEditor"));

interface NewsEvent {
    id: number;
    title: string;
    slug: string;
    type: string;
    excerpt: string;
    content: string;
    author: string;
    status: string;
    is_published: boolean;
    is_featured: boolean;
    event_date: string;
    created_at: string;
    imageUrl?: string;
    link_type: 'inside' | 'outside';
    external_url?: string;
}

// Helper to generate slug from title
const generateSlug = (title: string) => {
    return title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
};

export default function AdminNewsPage() {
    const [data, setData] = useState<NewsEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [openModal, setOpenModal] = useState(false);
    const [editingItem, setEditingItem] = useState<NewsEvent | null>(null);

    interface NewsFormData {
        title: string;
        slug: string;
        type: string;
        excerpt: string;
        content: string;
        author: string;
        status: string;
        is_featured: boolean;
        event_date: string;
        imageUrl?: string;
        link_type: 'inside' | 'outside';
        external_url?: string;
    }
    const [formData, setFormData] = useState<NewsFormData>({
        title: "",
        slug: "",
        type: "news",
        excerpt: "",
        content: "",
        author: "",
        status: "draft",
        is_featured: false,
        event_date: "",
        imageUrl: "",
        link_type: "inside",
        external_url: "",
    });

    const fetchData = async () => {
        try {
            const result = await api.get<NewsEvent[]>(`/admin/news`);
            if (result.success && result.data) {
                setData(result.data);
            } else {
                toast.error(result.error || "Failed to fetch news");
            }
        } catch (error) {
            console.error("Failed to fetch news:", error);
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
            type: "news",
            excerpt: "",
            content: "",
            author: "",
            status: "draft",
            is_featured: false,
            event_date: "",
            imageUrl: "",
            link_type: "inside",
            external_url: "",
        });
        setOpenModal(true);
    };

    const handleEdit = (item: NewsEvent) => {
        setEditingItem(item);
        setFormData({
            title: item.title || "",
            slug: item.slug || "",
            type: item.type || "news",
            excerpt: item.excerpt || "",
            content: item.content || "",
            author: item.author || "",
            status: item.status || "draft",
            is_featured: item.is_featured || false,
            event_date: item.event_date ? new Date(item.event_date).toISOString().split('T')[0] : "",
            imageUrl: (item as any).imageUrl || "",
            link_type: item.link_type || "inside",
            external_url: item.external_url || "",
        });
        setOpenModal(true);
    };

    const handleDelete = async (item: NewsEvent) => {
        if (!confirm("Delete this item?")) return;
        try {
            const result = await api.delete(`/admin/news/${item.id}`);
            if (result.success) {
                toast.success("Item deleted successfully");
                fetchData();
            } else {
                toast.error(result.error || "Failed to delete item");
            }
        } catch (e) {
            toast.error("Failed to delete item");
        }
    };

    const handleTitleChange = (title: string) => {
        setFormData({
            ...formData,
            title,
            slug: editingItem?.slug || generateSlug(title),
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const endpoint = editingItem
            ? `/admin/news/${editingItem.id}`
            : `/admin/news`;

        // Prepare payload
        const payload: Record<string, any> = {
            ...formData,
            // Ensure imageUrl is sent only if present
            ...(formData as any).imageUrl ? { imageUrl: (formData as any).imageUrl } : {},
            is_published: formData.status === "published",
        };

        if (!payload.event_date) {
            payload.event_date = null;
        } else {
            payload.event_date = new Date(payload.event_date).toISOString();
        }

        try {
            const result = editingItem
                ? await api.put(endpoint, payload)
                : await api.post(endpoint, payload);

            if (result.success) {
                setOpenModal(false);
                toast.success(editingItem ? "Item updated successfully" : "Item created successfully");
                fetchData();
            } else {
                toast.error(result.error || "Failed to save");
            }
        } catch (error: any) {
            toast.error(error.message || "Failed to save changes");
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="pb-20">
            <h1 className="font-serif text-3xl mb-8">News & Events Management</h1>

            <DataTable
                title="News Items"
                data={data}
                columns={[
                    { header: "Title", accessorKey: "title" },
                    { header: "Type", accessorKey: "type", cell: (item) => <span className="capitalize">{item.type}</span> },
                    {
                        header: "Status",
                        accessorKey: "status",
                        cell: (item) => (
                            <span className={`px-2 py-1 rounded text-xs font-bold ${item.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                }`}>
                                {item.status || 'draft'}
                            </span>
                        )
                    },
                    { header: "Featured", accessorKey: "is_featured", cell: (item) => item.is_featured ? "⭐" : "" }
                ]}
                onCreate={handleCreate}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            {openModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm overflow-y-auto py-10">
                    <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-4xl my-auto mx-4 max-h-[90vh] overflow-y-auto">
                        <h2 className="text-xl font-serif mb-6">{editingItem ? "Edit Item" : "New Item"}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Title</label>
                                <input
                                    value={formData.title}
                                    onChange={e => handleTitleChange(e.target.value)}
                                    className="w-full border p-2 rounded"
                                    required
                                />
                            </div>
                            {/* Image Upload */}
                            <div className="mt-4">
                                <label className="block text-sm font-medium mb-1">Featured Image</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={async (e) => {
                                        const file = e.target.files?.[0];
                                        if (!file) return;
                                        const form = new FormData();
                                        form.append('image', file);
                                        try {
                                            console.log('Uploading file:', file.name);
                                            const res = await api.postForm(`/admin/news/upload`, form) as any;
                                            console.log('Upload response:', res);
                                            if (res && res.success && res.data?.url) {
                                                setFormData(prev => ({ ...prev, imageUrl: res.data.url }));
                                                toast.success('Image uploaded successfully');
                                            } else {
                                                const errorMsg = res?.error || 'Image upload failed';
                                                console.error('Upload failed:', errorMsg);
                                                toast.error(errorMsg);
                                            }
                                        } catch (err) {
                                            console.error('Upload exception:', err);
                                            toast.error(`Image upload error: ${err instanceof Error ? err.message : 'Unknown error'}`);
                                        }
                                    }}
                                    className="w-full"
                                />
                                {formData.imageUrl && (
                                    <img src={formData.imageUrl} alt="Preview" className="mt-2 h-32 object-cover" />
                                )}
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Slug</label>
                                    <input
                                        value={formData.slug}
                                        onChange={e => setFormData({ ...formData, slug: e.target.value })}
                                        className="w-full border p-2 rounded text-sm text-gray-600"
                                        placeholder="auto-generated-from-title"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Author</label>
                                    <input
                                        value={formData.author}
                                        onChange={e => setFormData({ ...formData, author: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        placeholder="Research Communications"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Type</label>
                                    <select
                                        value={formData.type}
                                        onChange={e => setFormData({ ...formData, type: e.target.value })}
                                        className="w-full border p-2 rounded bg-white"
                                    >
                                        <option value="news">News</option>
                                        <option value="blog">Blog Post</option>
                                        <option value="event">Event</option>
                                        <option value="seminar">Seminar</option>
                                        <option value="workshop">Workshop</option>
                                        <option value="conference">Conference</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Status</label>
                                    <select
                                        value={formData.status}
                                        onChange={e => setFormData({ ...formData, status: e.target.value })}
                                        className="w-full border p-2 rounded bg-white"
                                    >
                                        <option value="draft">Draft</option>
                                        <option value="published">Published</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Date (Optional)</label>
                                    <input
                                        type="date"
                                        value={formData.event_date}
                                        onChange={e => setFormData({ ...formData, event_date: e.target.value })}
                                        className="w-full border p-2 rounded"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Excerpt (Short Description)</label>
                                <textarea
                                    value={formData.excerpt}
                                    onChange={e => setFormData({ ...formData, excerpt: e.target.value })}
                                    className="w-full border p-2 rounded h-16"
                                    placeholder="Brief summary for listings..."
                                />
                            </div>
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="is_featured"
                                    checked={formData.is_featured}
                                    onChange={e => setFormData({ ...formData, is_featured: e.target.checked })}
                                    className="w-4 h-4"
                                />
                                <label htmlFor="is_featured" className="text-sm font-medium">Featured Article</label>
                            </div>

                            {/* Link Type */}
                            <div>
                                <label className="block text-sm font-medium mb-2">Link Type</label>
                                <div className="flex gap-6">
                                    <label className="flex items-center gap-2">
                                        <input
                                            type="radio"
                                            name="link_type"
                                            value="inside"
                                            checked={formData.link_type === 'inside'}
                                            onChange={e => setFormData({ ...formData, link_type: 'inside' })}
                                            className="w-4 h-4"
                                        />
                                        <span className="text-sm">Inside (Blog Post)</span>
                                    </label>
                                    <label className="flex items-center gap-2">
                                        <input
                                            type="radio"
                                            name="link_type"
                                            value="outside"
                                            checked={formData.link_type === 'outside'}
                                            onChange={e => setFormData({ ...formData, link_type: 'outside' })}
                                            className="w-4 h-4"
                                        />
                                        <span className="text-sm">Outside (External Link)</span>
                                    </label>
                                </div>
                            </div>

                            {/* External URL - Only show when link_type is 'outside' */}
                            {formData.link_type === 'outside' && (
                                <div>
                                    <label className="block text-sm font-medium mb-1">External URL *</label>
                                    <input
                                        type="url"
                                        value={formData.external_url}
                                        onChange={e => setFormData({ ...formData, external_url: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        placeholder="https://example.com/article"
                                        required={formData.link_type === 'outside'}
                                    />
                                    <p className="text-xs text-gray-500 mt-1">This link will open in a new tab when clicked from the banner</p>
                                </div>
                            )}

                            {/* Content Editor - Only show when link_type is 'inside' */}
                            {formData.link_type === 'inside' && (
                                <div>
                                    <label className="block text-sm font-medium mb-2">Content</label>
                                    <Suspense fallback={<div className="border p-4 rounded h-48 bg-gray-50 flex items-center justify-center">Loading editor...</div>}>
                                        <RichTextEditor
                                            content={formData.content}
                                            onChange={(html) => setFormData({ ...formData, content: html })}
                                            placeholder="Write your article content here..."
                                        />
                                    </Suspense>
                                </div>
                            )}
                            <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
                                <Button variant="outline" type="button" onClick={() => setOpenModal(false)}>Cancel</Button>
                                <Button variant="solid" type="submit">
                                    {formData.status === 'draft' ? 'Save Draft' : 'Publish'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
