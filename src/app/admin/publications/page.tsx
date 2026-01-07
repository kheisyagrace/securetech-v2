"use client";

import { useState, useEffect } from "react";
import DataTable from "@/components/admin/DataTable";
import Button from "@/components/ui/Button";
import { toast } from "sonner";
import api from "@/lib/api";

interface Publication {
    id: number;
    title: string;
    authors: string[];
    publication_type: string;
    year: number;
    journal_name: string;
    journal_url: string;
    url: string;
    description: string;
    pdf_path?: string;
    bibtex_path?: string;
}

export default function AdminPublicationsPage() {
    const [data, setData] = useState<Publication[]>([]);
    const [loading, setLoading] = useState(true);
    const [openModal, setOpenModal] = useState(false);
    const [editingItem, setEditingItem] = useState<Publication | null>(null);

    const [formData, setFormData] = useState({
        title: "",
        authors: "",
        publication_type: "journal",
        year: new Date().getFullYear(),
        journal_name: "",
        journal_url: "",
        url: "",
        description: "",
        doi: "",
        abstract: "",
    });

    const [files, setFiles] = useState<{ pdf: File | null; bibtex: File | null }>({
        pdf: null,
        bibtex: null,
    });

    const fetchData = async () => {
        try {
            // Fetch all publications without pagination for admin (or with high limit)
            const result = await api.get<any>(`/publications?limit=1000`);
            if (result.success && result.data) {
                // Handle both old format (direct array) and new format (nested with pagination)
                const publications = result.data.data || result.data;
                setData(Array.isArray(publications) ? publications : []);
            }
        } catch (error) {
            console.error("Failed to fetch publications:", error);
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
            authors: "",
            publication_type: "journal",
            year: new Date().getFullYear(),
            journal_name: "",
            journal_url: "",
            url: "",
            description: "",
            doi: "",
            abstract: "",
        });
        setFiles({ pdf: null, bibtex: null });
        setOpenModal(true);
    };

    const handleEdit = (item: any) => {
        setEditingItem(item);
        setFormData({
            title: item.title || "",
            authors: item.authors ? item.authors.join(", ") : "",
            publication_type: item.publication_type || "journal",
            year: item.year || new Date().getFullYear(),
            journal_name: item.journal_name || "",
            journal_url: item.journal_url || "",
            url: item.url || "",
            description: item.description || "",
            doi: item.doi || "",
            abstract: item.abstract || "",
        });
        setFiles({ pdf: null, bibtex: null });
        setOpenModal(true);
    };

    const handleDelete = async (item: Publication) => {
        if (!confirm("Delete this publication?")) return;
        try {
            const result = await api.delete(`/admin/publications/${item.id}`);
            if (result.success) {
                toast.success("Publication deleted successfully");
                fetchData();
            } else {
                toast.error(result.error || "Failed to delete publication");
            }
        } catch (e) {
            toast.error("Failed to delete publication");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const endpoint = editingItem
            ? `/admin/publications/${editingItem.id}`
            : `/admin/publications`;

        const payload = {
            ...formData,
            year: Number(formData.year),
            authors: formData.authors ? formData.authors.split(",").map((s: string) => s.trim()) : [],
        };
        // Files processing to be implemented

        try {
            const result = editingItem
                ? await api.put(endpoint, payload)
                : await api.post(endpoint, payload);

            if (result.success) {
                setOpenModal(false);
                toast.success(editingItem ? "Publication updated successfully" : "Publication created successfully");
                fetchData();
            } else {
                toast.error(result.error || "Failed to save publication");
            }
        } catch (error: any) {
            toast.error(error.message || "Failed to save publication");
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="pb-20">
            <h1 className="font-serif text-3xl mb-8">Publications Management</h1>

            <DataTable
                title="Publications"
                data={data}
                columns={[
                    { header: "Year", accessorKey: "year" },
                    { header: "Type", accessorKey: "publication_type", cell: (item) => <span className="capitalize">{item.publication_type}</span> },
                    { header: "Title", accessorKey: "title" },
                    { header: "Journal/Venue", accessorKey: "journal_name" },
                ]}
                onCreate={handleCreate}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            {openModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm overflow-y-auto pt-10 pb-10">
                    <div className="bg-white p-8 rounded-lg shadow-xl w-full my-auto">
                        <h2 className="text-xl font-serif mb-6">{editingItem ? "Edit Publication" : "New Publication"}</h2>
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
                                <label className="block text-sm font-medium mb-1">Authors (comma separated)</label>
                                <input
                                    value={formData.authors}
                                    onChange={e => setFormData({ ...formData, authors: e.target.value })}
                                    className="w-full border p-2 rounded"
                                    placeholder="John Doe, Jane Smith"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Type</label>
                                    <select
                                        value={formData.publication_type}
                                        onChange={e => setFormData({ ...formData, publication_type: e.target.value })}
                                        className="w-full border p-2 rounded bg-white"
                                    >
                                        <option value="journal">Journal</option>
                                        <option value="conference">Conference</option>
                                        <option value="book">Book</option>
                                        <option value="chapter">Book Chapter</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Year</label>
                                    <input
                                        type="number"
                                        value={formData.year}
                                        onChange={e => setFormData({ ...formData, year: Number(e.target.value) })}
                                        className="w-full border p-2 rounded"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Journal / Venue Name</label>
                                    <input
                                        value={formData.journal_name}
                                        onChange={e => setFormData({ ...formData, journal_name: e.target.value })}
                                        className="w-full border p-2 rounded"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Journal URL (New Tab)</label>
                                    <input
                                        value={formData.journal_url}
                                        onChange={e => setFormData({ ...formData, journal_url: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        placeholder="https://journal.com/..."
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full border p-2 rounded h-20"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4 border-t pt-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Upload PDF (Optional)</label>
                                    <input
                                        type="file"
                                        accept=".pdf"
                                        onChange={e => setFiles({ ...files, pdf: e.target.files?.[0] || null })}
                                        className="w-full text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Upload BibTeX (Optional)</label>
                                    <input
                                        type="file"
                                        accept=".bib,.txt"
                                        onChange={e => setFiles({ ...files, bibtex: e.target.files?.[0] || null })}
                                        className="w-full text-sm"
                                    />
                                </div>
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
