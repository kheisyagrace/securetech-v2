"use client";

import { useState, useEffect, KeyboardEvent } from "react";
import DataTable from "@/components/admin/DataTable";
import Button from "@/components/ui/Button";
import { toast } from "sonner";
import api from "@/lib/api";
import { FileText, Award, FlaskConical, ShieldCheck, Briefcase, Image as ImageIcon, Tag, X } from "lucide-react";

// ── Types ──────────────────────────────────────────────
type AdminTab = "papers" | "technical-reports" | "patents" | "case-studies" | "awards";

interface Publication {
    id: number;
    title: string;
    authors: string[];
    publication_type: string;
    date?: string;
    year: number;
    journal_name: string;
    journal_url: string;
    url: string;
    description: string;
    pdf_path?: string;
    bibtex_path?: string;
    tags?: string[];
}

interface TechnicalReport {
    id: number;
    title: string;
    authors: string[];
    year: number;
    abstract: string;
    report_number: string;
    institution: string;
    url: string;
    pdf_path: string;
    description: string;
}

interface AwardItem {
    id: number;
    title: string;
    description: string;
    recipient: string;
    awarding_body: string;
    year: number;
    image_url: string;
    video_url: string;
    url: string;
}

// ── Tab definitions ────────────────────────────────────
const tabs: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: "papers", label: "Papers", icon: <FileText className="w-4 h-4" /> },
    { id: "technical-reports", label: "Technical Reports", icon: <FlaskConical className="w-4 h-4" /> },
    { id: "patents", label: "Patents", icon: <ShieldCheck className="w-4 h-4" /> },
    { id: "case-studies", label: "Case Studies", icon: <Briefcase className="w-4 h-4" /> },
    { id: "awards", label: "Awards", icon: <Award className="w-4 h-4" /> },
];

export default function AdminPublicationsPage() {
    const [activeTab, setActiveTab] = useState<AdminTab>("papers");

    return (
        <div className="pb-20">
            <h1 className="font-serif text-3xl mb-8">Publications Management</h1>

            {/* Tab navigation */}
            <div className="mb-8 border-b border-border">
                <div className="flex gap-1 -mb-px overflow-x-auto">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id
                                ? "border-accent text-accent"
                                : "border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300"
                                }`}
                        >
                            {tab.icon}
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Tab content */}
            {activeTab === "papers" && <PapersTab />}
            {activeTab === "technical-reports" && <TechnicalReportsTab />}
            {activeTab === "patents" && <PlaceholderTab label="Patents" />}
            {activeTab === "case-studies" && <PlaceholderTab label="Case Studies" />}
            {activeTab === "awards" && <AwardsTab />}
        </div>
    );
}

// ═══════════════════════════════════════════════════════
// Papers Tab (existing logic, extracted into component)
// ═══════════════════════════════════════════════════════
function PapersTab() {
    const [data, setData] = useState<Publication[]>([]);
    const [loading, setLoading] = useState(true);
    const [openModal, setOpenModal] = useState(false);
    const [editingItem, setEditingItem] = useState<Publication | null>(null);

    const [formData, setFormData] = useState({
        title: "", authors: "", publication_type: "journal",
        date: "",
        year: new Date().getFullYear(), journal_name: "", journal_url: "",
        url: "", description: "", doi: "", abstract: "",
        pdf_path: "", bibtex_path: "",
    });

    const [tags, setTags] = useState<string[]>([]);
    const [tagInput, setTagInput] = useState("");
    const [saving, setSaving] = useState(false);

    const addTag = (value: string) => {
        const t = value.trim().toLowerCase();
        if (t && !tags.includes(t)) setTags((prev) => [...prev, t]);
        setTagInput("");
    };

    const removeTag = (t: string) => setTags((prev) => prev.filter((x) => x !== t));

    const [files, setFiles] = useState<{ pdf: File | null; bibtex: File | null }>({ pdf: null, bibtex: null });

    const fetchData = async () => {
        try {
            const result = await api.get<any>(`/publications?limit=1000`);
            if (result.success && result.data) {
                const publications = result.data.data || result.data;
                setData(Array.isArray(publications) ? publications : []);
            }
        } catch (error) {
            console.error("Failed to fetch publications:", error);
        } finally {
            setLoading(false);
        }
    };

    const uploadFile = async (file: File, type: string): Promise<string> => {
        const uploadFormData = new FormData();
        uploadFormData.append("file", file);
        uploadFormData.append("type", type);

        const res = await fetch("/api/admin/upload", {
            method: "POST",
            headers: { Authorization: `Bearer ${localStorage.getItem("access_token")}` },
            body: uploadFormData,
        });
        const json = await res.json();
        if (json.success && json.data?.url) {
            return json.data.url;
        } else {
            throw new Error(json.error || "Upload failed");
        }
    };

    useEffect(() => { fetchData(); }, []);

    const handleCreate = () => {
        setEditingItem(null);
        setFormData({
            title: "", authors: "", publication_type: "journal",
            date: "",
            year: new Date().getFullYear(), journal_name: "", journal_url: "",
            url: "", description: "", doi: "", abstract: "",
            pdf_path: "", bibtex_path: "",
        });
        setTags([]);
        setTagInput("");
        setFiles({ pdf: null, bibtex: null });
        setOpenModal(true);
    };

    const handleEdit = (item: any) => {
        setEditingItem(item);
        setFormData({
            title: item.title || "", authors: item.authors ? item.authors.join(", ") : "",
            publication_type: item.publication_type || "journal",
            date: item.date ? new Date(item.date).toISOString().split('T')[0] : "",
            year: item.year || new Date().getFullYear(),
            journal_name: item.journal_name || "", journal_url: item.journal_url || "",
            url: item.url || "", description: item.description || "",
            doi: item.doi || "", abstract: item.abstract || "",
            pdf_path: item.pdf_path || "", bibtex_path: item.bibtex_path || "",
        });
        setTags(Array.isArray(item.tags) ? item.tags : []);
        setTagInput("");
        setFiles({ pdf: null, bibtex: null });
        setOpenModal(true);
    };

    const handleDelete = async (item: Publication) => {
        if (!confirm("Delete this publication?")) return;
        try {
            const result = await api.delete(`/admin/publications/${item.id}`);
            if (result.success) { toast.success("Publication deleted successfully"); fetchData(); }
            else toast.error(result.error || "Failed to delete publication");
        } catch { toast.error("Failed to delete publication"); }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);

        let pdfPath = formData.pdf_path;
        let bibtexPath = formData.bibtex_path;

        try {
            if (files.pdf) {
                pdfPath = await uploadFile(files.pdf, "publications");
            }
            if (files.bibtex) {
                bibtexPath = await uploadFile(files.bibtex, "publications");
            }
        } catch (error: any) {
            toast.error(error.message || "Failed to upload file(s)");
            setSaving(false);
            return;
        }

        const endpoint = editingItem ? `/admin/publications/${editingItem.id}` : `/admin/publications`;
        const payload = {
            ...formData,
            year: Number(formData.year),
            authors: formData.authors ? formData.authors.split(",").map((s: string) => s.trim()) : [],
            tags,
            pdf_path: pdfPath,
            bibtex_path: bibtexPath,
        };

        try {
            const result = editingItem ? await api.put(endpoint, payload) : await api.post(endpoint, payload);
            if (result.success) { 
                setOpenModal(false); 
                toast.success(editingItem ? "Publication updated successfully" : "Publication created successfully"); 
                fetchData(); 
            } else { 
                toast.error(result.error || "Failed to save publication"); 
            }
        } catch (error: any) { 
            toast.error(error.message || "Failed to save publication"); 
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="text-center py-20 text-gray-400">Loading publications...</div>;

    return (
        <>
            <DataTable
                title="Papers"
                data={data}
                columns={[
                    { header: "Year", accessorKey: "year" },
                    { header: "Date", accessorKey: "date", cell: (item) => item.date ? new Date(item.date).toLocaleDateString('id-ID') : "-" },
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
                                <input value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} className="w-full border p-2 rounded" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Authors (comma separated)</label>
                                <input value={formData.authors} onChange={e => setFormData({ ...formData, authors: e.target.value })} className="w-full border p-2 rounded" placeholder="John Doe, Jane Smith" />
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Type</label>
                                    <select value={formData.publication_type} onChange={e => setFormData({ ...formData, publication_type: e.target.value })} className="w-full border p-2 rounded bg-white">
                                        <option value="journal">Journal</option>
                                        <option value="conference">Conference</option>
                                        <option value="book">Book</option>
                                        <option value="chapter">Book Chapter</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Publication Date</label>
                                    <input type="date" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} className="w-full border p-2 rounded bg-white" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Year</label>
                                    <input type="number" value={formData.year} onChange={e => setFormData({ ...formData, year: Number(e.target.value) })} className="w-full border p-2 rounded" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Journal / Venue Name</label>
                                    <input value={formData.journal_name} onChange={e => setFormData({ ...formData, journal_name: e.target.value })} className="w-full border p-2 rounded" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Journal URL (New Tab)</label>
                                    <input value={formData.journal_url} onChange={e => setFormData({ ...formData, journal_url: e.target.value })} className="w-full border p-2 rounded" placeholder="https://journal.com/..." />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Description</label>
                                <textarea value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="w-full border p-2 rounded h-20" />
                            </div>

                            {/* Tags */}
                            <div>
                                <label className="block text-sm font-medium mb-1 flex items-center gap-1"><Tag className="w-3.5 h-3.5" /> Tags / Kategori</label>
                                <div className="flex flex-wrap gap-1.5 mb-2">
                                    {tags.map((t) => (
                                        <span key={t} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-gray-50 border border-gray-200 text-gray-900 text-xs font-medium shadow-xs">
                                            {t}
                                            <button type="button" onClick={() => removeTag(t)} className="ml-1 text-gray-400 hover:text-red-500 transition-colors p-0.5 rounded hover:bg-gray-200">
                                                <X className="w-3.5 h-3.5" />
                                            </button>
                                        </span>
                                    ))}
                                </div>
                                <input
                                    value={tagInput}
                                    onChange={e => setTagInput(e.target.value)}
                                    onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
                                        if (e.key === "Enter" || e.key === ",") {
                                            e.preventDefault();
                                            addTag(tagInput);
                                        }
                                    }}
                                    placeholder="Ketik tag lalu tekan Enter (contoh: honeypot, firewall)"
                                    className="w-full border p-2 rounded text-sm"
                                />
                                <p className="text-xs text-gray-400 mt-1">Tekan Enter atau koma untuk menambahkan tag</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4 border-t pt-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Upload PDF (Optional)</label>
                                    {formData.pdf_path && (
                                        <div className="flex items-center gap-2 mb-2 text-xs text-green-600 bg-green-50 p-2 rounded border border-green-200">
                                            <span className="truncate max-w-[200px]">Existing: {formData.pdf_path.split('/').pop()}</span>
                                            <button 
                                                type="button" 
                                                onClick={() => setFormData({ ...formData, pdf_path: "" })}
                                                className="text-red-500 hover:text-red-700 font-bold ml-auto"
                                                title="Delete file reference"
                                                disabled={saving}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    )}
                                    <input type="file" accept=".pdf" onChange={e => setFiles({ ...files, pdf: e.target.files?.[0] || null })} className="w-full text-sm" disabled={saving} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Upload BibTeX (Optional)</label>
                                    {formData.bibtex_path && (
                                        <div className="flex items-center gap-2 mb-2 text-xs text-blue-600 bg-blue-50 p-2 rounded border border-blue-200">
                                            <span className="truncate max-w-[200px]">Existing: {formData.bibtex_path.split('/').pop()}</span>
                                            <button 
                                                type="button" 
                                                onClick={() => setFormData({ ...formData, bibtex_path: "" })}
                                                className="text-red-500 hover:text-red-700 font-bold ml-auto"
                                                title="Delete file reference"
                                                disabled={saving}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    )}
                                    <input type="file" accept=".bib,.txt" onChange={e => setFiles({ ...files, bibtex: e.target.files?.[0] || null })} className="w-full text-sm" disabled={saving} />
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 mt-6">
                                <Button variant="outline" type="button" onClick={() => setOpenModal(false)} disabled={saving}>Cancel</Button>
                                <Button variant="solid" type="submit" disabled={saving}>{saving ? "Saving..." : "Save"}</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}

// ═══════════════════════════════════════════════════════
// Technical Reports Tab
// ═══════════════════════════════════════════════════════
function TechnicalReportsTab() {
    const [data, setData] = useState<TechnicalReport[]>([]);
    const [loading, setLoading] = useState(true);
    const [openModal, setOpenModal] = useState(false);
    const [editingItem, setEditingItem] = useState<TechnicalReport | null>(null);

    const [formData, setFormData] = useState({
        title: "", authors: "", year: new Date().getFullYear(),
        report_number: "", institution: "", url: "",
        abstract: "", pdf_path: "", description: "",
    });

    const fetchData = async () => {
        try {
            const result = await api.get<any>(`/admin/technical-reports`);
            if (result.success && result.data) {
                const reports = Array.isArray(result.data) ? result.data : [];
                setData(reports);
            }
        } catch (error) {
            console.error("Failed to fetch technical reports:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(); }, []);

    const handleCreate = () => {
        setEditingItem(null);
        setFormData({ title: "", authors: "", year: new Date().getFullYear(), report_number: "", institution: "", url: "", abstract: "", pdf_path: "", description: "" });
        setOpenModal(true);
    };

    const handleEdit = (item: any) => {
        setEditingItem(item);
        setFormData({
            title: item.title || "", authors: item.authors ? item.authors.join(", ") : "",
            year: item.year || new Date().getFullYear(), report_number: item.report_number || "",
            institution: item.institution || "", url: item.url || "",
            abstract: item.abstract || "", pdf_path: item.pdf_path || "", description: item.description || "",
        });
        setOpenModal(true);
    };

    const handleDelete = async (item: TechnicalReport) => {
        if (!confirm("Delete this technical report?")) return;
        try {
            const result = await api.delete(`/admin/technical-reports/${item.id}`);
            if (result.success) { toast.success("Technical report deleted"); fetchData(); }
            else toast.error(result.error || "Failed to delete");
        } catch { toast.error("Failed to delete technical report"); }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const endpoint = editingItem ? `/admin/technical-reports/${editingItem.id}` : `/admin/technical-reports`;
        const payload = { ...formData, year: Number(formData.year), authors: formData.authors ? formData.authors.split(",").map((s: string) => s.trim()) : [] };

        try {
            const result = editingItem ? await api.put(endpoint, payload) : await api.post(endpoint, payload);
            if (result.success) { setOpenModal(false); toast.success(editingItem ? "Report updated" : "Report created"); fetchData(); }
            else toast.error(result.error || "Failed to save report");
        } catch (error: any) { toast.error(error.message || "Failed to save report"); }
    };

    if (loading) return <div className="text-center py-20 text-gray-400">Loading technical reports...</div>;

    return (
        <>
            <DataTable
                title="Technical Reports"
                data={data}
                columns={[
                    { header: "Year", accessorKey: "year" },
                    { header: "Report #", accessorKey: "report_number" },
                    { header: "Title", accessorKey: "title" },
                    { header: "Institution", accessorKey: "institution" },
                ]}
                onCreate={handleCreate}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            {openModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm overflow-y-auto pt-10 pb-10">
                    <div className="bg-white p-8 rounded-lg shadow-xl w-full my-auto">
                        <h2 className="text-xl font-serif mb-6">{editingItem ? "Edit Technical Report" : "New Technical Report"}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Title *</label>
                                <input value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} className="w-full border p-2 rounded" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Authors (comma separated)</label>
                                <input value={formData.authors} onChange={e => setFormData({ ...formData, authors: e.target.value })} className="w-full border p-2 rounded" placeholder="Author A, Author B" />
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Year *</label>
                                    <input type="number" value={formData.year} onChange={e => setFormData({ ...formData, year: Number(e.target.value) })} className="w-full border p-2 rounded" required />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Report Number</label>
                                    <input value={formData.report_number} onChange={e => setFormData({ ...formData, report_number: e.target.value })} className="w-full border p-2 rounded" placeholder="TR-2026-001" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Institution</label>
                                    <input value={formData.institution} onChange={e => setFormData({ ...formData, institution: e.target.value })} className="w-full border p-2 rounded" placeholder="SGU" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">URL</label>
                                <input value={formData.url} onChange={e => setFormData({ ...formData, url: e.target.value })} className="w-full border p-2 rounded" placeholder="https://..." />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Description</label>
                                <textarea value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="w-full border p-2 rounded h-20" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Abstract</label>
                                <textarea value={formData.abstract} onChange={e => setFormData({ ...formData, abstract: e.target.value })} className="w-full border p-2 rounded h-20" />
                            </div>
                            <div className="flex justify-end gap-3 mt-6">
                                <Button variant="outline" type="button" onClick={() => setOpenModal(false)}>Cancel</Button>
                                <Button variant="solid" type="submit">Save</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}

// ═══════════════════════════════════════════════════════
// Awards Tab (with image upload / video toggle)
// ═══════════════════════════════════════════════════════
function AwardsTab() {
    const [data, setData] = useState<AwardItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [openModal, setOpenModal] = useState(false);
    const [editingItem, setEditingItem] = useState<AwardItem | null>(null);
    const [uploading, setUploading] = useState(false);

    const DEFAULT_AWARD_IMAGE = "/images/default-awards.png";

    type MediaType = "image" | "video";
    const [mediaType, setMediaType] = useState<MediaType>("image");

    const [formData, setFormData] = useState({
        title: "", description: "", recipient: "",
        awarding_body: "", year: new Date().getFullYear(),
        image_url: "", video_url: "", url: "",
    });

    const fetchData = async () => {
        try {
            const result = await api.get<any>(`/admin/awards`);
            if (result.success && result.data) {
                const awards = Array.isArray(result.data) ? result.data : [];
                setData(awards);
            }
        } catch (error) {
            console.error("Failed to fetch awards:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(); }, []);

    const handleCreate = () => {
        setEditingItem(null);
        setMediaType("image");
        setFormData({ title: "", description: "", recipient: "", awarding_body: "", year: new Date().getFullYear(), image_url: "", video_url: "", url: "" });
        setOpenModal(true);
    };

    const handleEdit = (item: any) => {
        setEditingItem(item);
        // Auto-detect media type based on existing data
        if (item.video_url) {
            setMediaType("video");
        } else {
            setMediaType("image");
        }
        setFormData({
            title: item.title || "", description: item.description || "",
            recipient: item.recipient || "", awarding_body: item.awarding_body || "",
            year: item.year || new Date().getFullYear(),
            image_url: item.image_url || "", video_url: item.video_url || "", url: item.url || "",
        });
        setOpenModal(true);
    };

    const handleDelete = async (item: AwardItem) => {
        if (!confirm("Delete this award?")) return;
        try {
            const result = await api.delete(`/admin/awards/${item.id}`);
            if (result.success) { toast.success("Award deleted"); fetchData(); }
            else toast.error(result.error || "Failed to delete");
        } catch { toast.error("Failed to delete award"); }
    };

    const handleImageUpload = async (file: File) => {
        setUploading(true);
        try {
            const uploadFormData = new FormData();
            uploadFormData.append("file", file);
            uploadFormData.append("type", "awards");

            const res = await fetch("/api/admin/upload", {
                method: "POST",
                headers: { Authorization: `Bearer ${localStorage.getItem("access_token")}` },
                body: uploadFormData,
            });
            const json = await res.json();
            if (json.success && json.data?.url) {
                setFormData((prev) => ({ ...prev, image_url: json.data.url }));
                toast.success("Image uploaded");
            } else {
                toast.error(json.error || "Upload failed");
            }
        } catch {
            toast.error("Failed to upload image");
        } finally {
            setUploading(false);
        }
    };

    const handleMediaTypeChange = (type: MediaType) => {
        setMediaType(type);
        if (type === "image") {
            setFormData((prev) => ({ ...prev, video_url: "" }));
        } else {
            setFormData((prev) => ({ ...prev, image_url: "" }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const endpoint = editingItem ? `/admin/awards/${editingItem.id}` : `/admin/awards`;
        const payload = { ...formData, year: Number(formData.year) };

        try {
            const result = editingItem ? await api.put(endpoint, payload) : await api.post(endpoint, payload);
            if (result.success) { setOpenModal(false); toast.success(editingItem ? "Award updated" : "Award created"); fetchData(); }
            else toast.error(result.error || "Failed to save award");
        } catch (error: any) { toast.error(error.message || "Failed to save award"); }
    };

    if (loading) return <div className="text-center py-20 text-gray-400">Loading awards...</div>;

    return (
        <>
            <DataTable
                title="Awards"
                data={data}
                columns={[
                    { header: "Year", accessorKey: "year" },
                    { header: "Title", accessorKey: "title" },
                    { header: "Recipient", accessorKey: "recipient" },
                    { header: "Awarding Body", accessorKey: "awarding_body" },
                    {
                        header: "Media",
                        accessorKey: "image_url",
                        cell: (item) => item.video_url ? (
                            <span className="text-xs bg-red-50 text-red-600 px-2 py-1 rounded font-medium">🎬 Video</span>
                        ) : (
                            <img
                                src={item.image_url || DEFAULT_AWARD_IMAGE}
                                alt={item.title}
                                className="w-12 h-12 rounded object-cover border border-border"
                            />
                        ),
                    },
                ]}
                onCreate={handleCreate}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            {openModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm overflow-y-auto pt-10 pb-10">
                    <div className="bg-white p-8 rounded-lg shadow-xl w-full my-auto">
                        <h2 className="text-xl font-serif mb-6">{editingItem ? "Edit Award" : "New Award"}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Title & Recipient */}
                            <div>
                                <label className="block text-sm font-medium mb-1">Title *</label>
                                <input value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} className="w-full border p-2 rounded" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Recipient</label>
                                <input value={formData.recipient} onChange={e => setFormData({ ...formData, recipient: e.target.value })} className="w-full border p-2 rounded" placeholder="Person / Team name" />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Awarding Body</label>
                                    <input value={formData.awarding_body} onChange={e => setFormData({ ...formData, awarding_body: e.target.value })} className="w-full border p-2 rounded" placeholder="e.g. IEEE, ACM" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Year</label>
                                    <input type="number" value={formData.year} onChange={e => setFormData({ ...formData, year: Number(e.target.value) })} className="w-full border p-2 rounded" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Description</label>
                                <textarea value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="w-full border p-2 rounded h-20" />
                            </div>

                            {/* Media toggle: Image or Video */}
                            <div className="border-t pt-4 space-y-4">
                                <div className="flex items-center gap-2">
                                    <p className="text-xs text-text-secondary font-medium uppercase tracking-wider mr-2">Media Type</p>
                                    <button
                                        type="button"
                                        onClick={() => handleMediaTypeChange("image")}
                                        className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${mediaType === "image"
                                            ? "bg-accent text-white border-accent"
                                            : "bg-white text-text-secondary border-border hover:border-gray-400"
                                            }`}
                                    >
                                        📷 Image
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleMediaTypeChange("video")}
                                        className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${mediaType === "video"
                                            ? "bg-red-500 text-white border-red-500"
                                            : "bg-white text-text-secondary border-border hover:border-gray-400"
                                            }`}
                                    >
                                        🎬 Video (YouTube)
                                    </button>
                                </div>

                                {mediaType === "image" && (
                                    <div className="space-y-3">
                                        {/* Image preview */}
                                        <div className="flex items-start gap-4">
                                            <div className="w-32 h-32 rounded-lg border-2 border-dashed border-gray-300 overflow-hidden bg-gray-50 flex items-center justify-center shrink-0">
                                                {formData.image_url ? (
                                                    <img src={formData.image_url} alt="Preview" className="w-full h-full object-cover" />
                                                ) : (
                                                    <div className="flex flex-col items-center text-gray-400">
                                                        <ImageIcon className="w-8 h-8 mb-1" />
                                                        <span className="text-xs">Default</span>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex-1 space-y-2">
                                                <label className="block text-sm font-medium">Upload Image</label>
                                                <input
                                                    type="file"
                                                    accept="image/jpeg,image/jpg,image/png,image/webp"
                                                    onChange={(e) => {
                                                        const file = e.target.files?.[0];
                                                        if (file) handleImageUpload(file);
                                                    }}
                                                    className="w-full text-sm"
                                                    disabled={uploading}
                                                />
                                                {uploading && <p className="text-xs text-accent animate-pulse">Uploading...</p>}
                                                <p className="text-xs text-gray-400">Max 5MB · JPG, PNG, WebP</p>
                                                <p className="text-xs text-gray-400">Leave empty to use default award image</p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {mediaType === "video" && (
                                    <div>
                                        <label className="block text-sm font-medium mb-1">YouTube Embed URL</label>
                                        <input
                                            value={formData.video_url}
                                            onChange={e => setFormData({ ...formData, video_url: e.target.value })}
                                            className="w-full border p-2 rounded"
                                            placeholder="https://www.youtube.com/embed/..."
                                        />
                                        <p className="text-xs text-gray-400 mt-1">Paste the YouTube embed URL (e.g. https://www.youtube.com/embed/VIDEO_ID)</p>
                                    </div>
                                )}

                                <div>
                                    <label className="block text-sm font-medium mb-1">External Link</label>
                                    <input value={formData.url} onChange={e => setFormData({ ...formData, url: e.target.value })} className="w-full border p-2 rounded" placeholder="https://..." />
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 mt-6">
                                <Button variant="outline" type="button" onClick={() => setOpenModal(false)}>Cancel</Button>
                                <Button variant="solid" type="submit" disabled={uploading}>{uploading ? "Uploading..." : "Save"}</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}

// ═══════════════════════════════════════════════════════
// Placeholder Tab (Patents / Case Studies)
// ═══════════════════════════════════════════════════════
function PlaceholderTab({ label }: { label: string }) {
    return (
        <div className="bg-white rounded-lg border border-border shadow-sm p-16 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                <ShieldCheck className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="font-serif text-xl mb-2 text-text-primary">{label}</h3>
            <p className="text-text-secondary text-sm">
                This section is under development. Content management for {label.toLowerCase()} will be available soon.
            </p>
        </div>
    );
}
