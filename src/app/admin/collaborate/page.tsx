"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import DataTable from "@/components/admin/DataTable";
import Button from "@/components/ui/Button";
import { toast } from "sonner";
import api from "@/lib/api";
import { Save, Building2, FileText, Inbox, X, Landmark, Briefcase } from "lucide-react";

interface CollaborateSection {
    id: number;
    section_type: string;
    title: string;
    subtitle: string;
    content: string;
    image_url: string;
    is_published: boolean;
}

interface UniversityPartnership {
    id: number;
    university_name: string;
    country: string;
    logo_url: string;
    description: string;
    collaboration_type: string;
    start_year: number;
    end_year: number | null;
    projects_count: number;
    is_active: boolean;
    is_featured: boolean;
}

interface PartnerItem {
    id: number;
    name: string;
    partner_type: string;
    logo_url: string;
    website_url?: string;
    description?: string;
    is_active: boolean;
    order_index: number;
}

interface CollaborationRequest {
    id: number;
    name: string;
    email: string;
    organization: string;
    position: string;
    research_area: string;
    proposal_summary: string;
    status: string;
    created_at: string;
}

type TabType = "sections" | "government" | "industry" | "partnerships" | "requests";

export default function AdminCollaboratePage() {
    const [activeTab, setActiveTab] = useState<TabType>("sections");
    const [sections, setSections] = useState<CollaborateSection[]>([]);
    const [partnerships, setPartnerships] = useState<UniversityPartnership[]>([]);
    const [govPartners, setGovPartners] = useState<PartnerItem[]>([]);
    const [industryPartners, setIndustryPartners] = useState<PartnerItem[]>([]);
    const [requests, setRequests] = useState<CollaborationRequest[]>([]);
    const [loading, setLoading] = useState(true);

    // Section editing
    const [editingSection, setEditingSection] = useState<CollaborateSection | null>(null);
    const [sectionForm, setSectionForm] = useState({
        title: "",
        subtitle: "",
        content: "",
        is_published: true,
    });

    // Partnership modal (University)
    const [partnershipModal, setPartnershipModal] = useState(false);
    const [editingPartnership, setEditingPartnership] = useState<UniversityPartnership | null>(null);
    const [partnershipForm, setPartnershipForm] = useState({
        university_name: "",
        country: "",
        description: "",
        collaboration_type: "Research",
        start_year: new Date().getFullYear(),
        end_year: null as number | null,
        projects_count: 0,
        is_active: true,
        is_featured: false,
    });
    const [logoFile, setLogoFile] = useState<File | null>(null);
    const [logoPreview, setLogoPreview] = useState<string>("");

    // General Partner modal (Government / Industry)
    const [partnerModal, setPartnerModal] = useState(false);
    const [partnerTypeTarget, setPartnerTypeTarget] = useState<"government" | "industry">("government");
    const [editingPartner, setEditingPartner] = useState<PartnerItem | null>(null);
    const [partnerForm, setPartnerForm] = useState({
        name: "",
        partner_type: "government",
        website_url: "",
        description: "",
        order_index: 0,
        is_active: true,
    });
    const [partnerLogoFile, setPartnerLogoFile] = useState<File | null>(null);
    const [partnerLogoPreview, setPartnerLogoPreview] = useState<string>("");

    const fetchData = async () => {
        try {
            const [sectionsRes, partnershipsRes, requestsResult, govRes, indRes] = await Promise.all([
                api.get<CollaborateSection[]>('/collaborate-page'),
                api.get<UniversityPartnership[]>('/university-partnerships?all=true'),
                api.get<CollaborationRequest[]>('/admin/collaboration-requests'),
                api.get<PartnerItem[]>('/admin/partners?type=government'),
                api.get<PartnerItem[]>('/admin/partners?type=industry'),
            ]);

            if (sectionsRes.success && sectionsRes.data) {
                setSections(sectionsRes.data);
            }

            if (partnershipsRes.success && partnershipsRes.data) {
                setPartnerships(partnershipsRes.data);
            }

            if (requestsResult.success && Array.isArray(requestsResult.data)) {
                setRequests(requestsResult.data);
            } else {
                setRequests([]);
            }

            if (govRes.success && govRes.data) {
                setGovPartners(govRes.data);
            }

            if (indRes.success && indRes.data) {
                setIndustryPartners(indRes.data);
            }
        } catch (error) {
            console.error("Failed to fetch data:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // Section handlers
    const handleEditSection = (section: CollaborateSection) => {
        setEditingSection(section);
        setSectionForm({
            title: section.title || "",
            subtitle: section.subtitle || "",
            content: section.content || "",
            is_published: section.is_published,
        });
    };

    const handleSaveSection = async () => {
        if (!editingSection) return;

        const result = await api.put(`/admin/collaborate-page/${editingSection.section_type}`, sectionForm);
        if (result.success) {
            toast.success("Section updated successfully");
            setEditingSection(null);
            fetchData();
        } else {
            toast.error(result.error || "Failed to update section");
        }
    };

    // Partnership handlers (University)
    const handleCreatePartnership = () => {
        setEditingPartnership(null);
        setPartnershipForm({
            university_name: "",
            country: "",
            description: "",
            collaboration_type: "Research",
            start_year: new Date().getFullYear(),
            end_year: null,
            projects_count: 0,
            is_active: true,
            is_featured: false,
        });
        setLogoFile(null);
        setLogoPreview("");
        setPartnershipModal(true);
    };

    const handleEditPartnership = (item: UniversityPartnership) => {
        setEditingPartnership(item);
        setPartnershipForm({
            university_name: item.university_name || "",
            country: item.country || "",
            description: item.description || "",
            collaboration_type: item.collaboration_type || "Research",
            start_year: item.start_year || new Date().getFullYear(),
            end_year: item.end_year,
            projects_count: item.projects_count || 0,
            is_active: Boolean(item.is_active),
            is_featured: Boolean(item.is_featured),
        });
        setLogoFile(null);
        setLogoPreview(item.logo_url || "");
        setPartnershipModal(true);
    };

    const handleSavePartnership = async (e: React.FormEvent) => {
        e.preventDefault();

        let logoUrl = logoPreview;

        if (logoFile) {
            const formData = new FormData();
            formData.append('file', logoFile);
            formData.append('type', 'partnerships');

            const uploadResult = await api.postForm<{ url: string }>('/admin/upload', formData);
            if (uploadResult.success && uploadResult.data) {
                logoUrl = uploadResult.data.url;
            } else {
                toast.error(uploadResult.error || "Failed to upload logo");
                return;
            }
        }

        const payload = {
            ...partnershipForm,
            logo_url: logoUrl
        };

        const endpoint = editingPartnership
            ? `/admin/university-partnerships/${editingPartnership.id}`
            : `/admin/university-partnerships`;

        const result = editingPartnership
            ? await api.put(endpoint, payload)
            : await api.post(endpoint, payload);

        if (result.success) {
            toast.success(editingPartnership ? "Partnership updated" : "Partnership created");
            setPartnershipModal(false);
            setLogoFile(null);
            setLogoPreview("");
            fetchData();
        } else {
            toast.error(result.error || "Failed to save partnership");
        }
    };

    const handleDeletePartnership = async (item: UniversityPartnership) => {
        if (!confirm(`Delete ${item.university_name}?`)) return;
        const result = await api.delete(`/admin/university-partnerships/${item.id}`);
        if (result.success) {
            toast.success("Partnership deleted");
            fetchData();
        } else {
            toast.error(result.error || "Failed to delete");
        }
    };

    // Government & Industry Partner handlers
    const handleCreatePartner = (type: "government" | "industry") => {
        setEditingPartner(null);
        setPartnerTypeTarget(type);
        const currentList = type === "government" ? govPartners : industryPartners;
        setPartnerForm({
            name: "",
            partner_type: type,
            website_url: "",
            description: "",
            order_index: currentList.length + 1,
            is_active: true,
        });
        setPartnerLogoFile(null);
        setPartnerLogoPreview("");
        setPartnerModal(true);
    };

    const handleEditPartner = (item: PartnerItem) => {
        setEditingPartner(item);
        setPartnerTypeTarget(item.partner_type as "government" | "industry");
        setPartnerForm({
            name: item.name,
            partner_type: item.partner_type,
            website_url: item.website_url || "",
            description: item.description || "",
            order_index: item.order_index || 0,
            is_active: item.is_active,
        });
        setPartnerLogoFile(null);
        setPartnerLogoPreview(item.logo_url || "");
        setPartnerModal(true);
    };

    const handleSavePartner = async (e: React.FormEvent) => {
        e.preventDefault();

        let logoUrl = partnerLogoPreview;

        if (partnerLogoFile) {
            const formData = new FormData();
            formData.append('file', partnerLogoFile);
            formData.append('type', 'partner-industry');

            const uploadResult = await api.postForm<{ url: string }>('/admin/upload', formData);
            if (uploadResult.success && uploadResult.data) {
                logoUrl = uploadResult.data.url;
            } else {
                toast.error(uploadResult.error || "Failed to upload logo");
                return;
            }
        }

        const payload = {
            ...partnerForm,
            partner_type: partnerTypeTarget,
            logo_url: logoUrl,
        };

        const endpoint = editingPartner
            ? `/admin/partners/${editingPartner.id}`
            : `/admin/partners`;

        const result = editingPartner
            ? await api.put(endpoint, payload)
            : await api.post(endpoint, payload);

        if (result.success) {
            toast.success(editingPartner ? "Partner updated" : "Partner created");
            setPartnerModal(false);
            setPartnerLogoFile(null);
            setPartnerLogoPreview("");
            fetchData();
        } else {
            toast.error(result.error || "Failed to save partner");
        }
    };

    const handleDeletePartner = async (item: PartnerItem) => {
        if (!confirm(`Delete ${item.name}?`)) return;
        const result = await api.delete(`/admin/partners/${item.id}`);
        if (result.success) {
            toast.success("Partner deleted");
            fetchData();
        } else {
            toast.error(result.error || "Failed to delete");
        }
    };

    // Request handlers
    const handleUpdateRequestStatus = async (request: CollaborationRequest, status: string) => {
        const result = await api.put(`/admin/collaboration-requests/${request.id}/status`, { status });
        if (result.success) {
            toast.success("Status updated");
            fetchData();
        } else {
            toast.error(result.error || "Failed to update status");
        }
    };

    if (loading) return <div>Loading...</div>;

    const tabs = [
        { id: "sections" as TabType, label: "Page Sections", icon: FileText },
        { id: "government" as TabType, label: "Government Partners", icon: Landmark },
        { id: "industry" as TabType, label: "Industry Partners", icon: Briefcase },
        { id: "partnerships" as TabType, label: "University Partnerships", icon: Building2 },
        { id: "requests" as TabType, label: "Collaboration Requests", icon: Inbox },
    ];

    return (
        <div className="pb-20">
            <h1 className="font-serif text-3xl mb-8">Collaborate Page Management</h1>

            {/* Tabs */}
            <div className="flex gap-2 mb-8 border-b overflow-x-auto">
                {tabs.map(tab => {
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${activeTab === tab.id
                                ? "border-accent text-accent"
                                : "border-transparent text-gray-500 hover:text-gray-700"
                                }`}
                        >
                            <Icon size={16} />
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {/* Sections Tab */}
            {activeTab === "sections" && (
                <div className="space-y-6">
                    {sections.map(section => (
                        <div key={section.id} className="bg-white rounded-lg border p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <span className="text-xs font-bold text-accent uppercase tracking-wider">
                                        {section.section_type}
                                    </span>
                                    <h3 className="font-medium text-lg">{section.title || "(No title)"}</h3>
                                </div>
                                <Button variant="outline" onClick={() => handleEditSection(section)}>
                                    Edit Section
                                </Button>
                            </div>
                            <p className="text-gray-500 text-sm mb-2">{section.subtitle || "(No subtitle)"}</p>
                            <span className={`inline-block px-2 py-0.5 rounded text-xs ${section.is_published ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                                {section.is_published ? 'Published' : 'Hidden'}
                            </span>
                        </div>
                    ))}

                    {/* Section Edit Modal */}
                    {editingSection && (
                        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
                            <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-[700px] my-auto max-h-[90vh] overflow-y-auto">
                                <h2 className="text-xl font-serif mb-6">
                                    Edit Section: {editingSection.section_type}
                                </h2>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Title</label>
                                        <input
                                            value={sectionForm.title || ""}
                                            onChange={e => setSectionForm({ ...sectionForm, title: e.target.value })}
                                            className="w-full border p-2 rounded"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Subtitle</label>
                                        <input
                                            value={sectionForm.subtitle || ""}
                                            onChange={e => setSectionForm({ ...sectionForm, subtitle: e.target.value })}
                                            className="w-full border p-2 rounded"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Content (HTML)</label>
                                        <textarea
                                            value={sectionForm.content || ""}
                                            onChange={e => setSectionForm({ ...sectionForm, content: e.target.value })}
                                            className="w-full border p-2 rounded h-40 font-mono text-sm"
                                        />
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            id="is_published"
                                            checked={sectionForm.is_published}
                                            onChange={e => setSectionForm({ ...sectionForm, is_published: e.target.checked })}
                                        />
                                        <label htmlFor="is_published" className="text-sm">Published</label>
                                    </div>
                                    <div className="flex justify-end gap-3 pt-4 border-t">
                                        <Button variant="outline" onClick={() => setEditingSection(null)}>Cancel</Button>
                                        <Button variant="solid" onClick={handleSaveSection}>
                                            <Save size={16} className="mr-2" />
                                            Save Changes
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Government Partners Tab */}
            {activeTab === "government" && (
                <DataTable
                    title="Government Partners"
                    data={govPartners}
                    columns={[
                        {
                            header: "Logo",
                            accessorKey: "logo_url",
                            cell: (item) => (
                                <div className="relative w-12 h-12 bg-black/5 rounded p-1 flex items-center justify-center">
                                    {item.logo_url ? (
                                        <Image
                                            src={item.logo_url.startsWith('/uploads/') ? `/api${item.logo_url}` : item.logo_url}
                                            alt={item.name}
                                            fill
                                            className="object-contain p-1"
                                        />
                                    ) : (
                                        <Landmark size={20} className="text-gray-400" />
                                    )}
                                </div>
                            )
                        },
                        { header: "Partner Name", accessorKey: "name" },
                        { header: "Website", accessorKey: "website_url" },
                        { header: "Order", accessorKey: "order_index" },
                        {
                            header: "Status",
                            accessorKey: "is_active",
                            cell: (item) => (
                                <span className={`px-2 py-1 rounded text-xs ${item.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                                    {item.is_active ? 'Active' : 'Inactive'}
                                </span>
                            )
                        }
                    ]}
                    onCreate={() => handleCreatePartner("government")}
                    onEdit={handleEditPartner}
                    onDelete={handleDeletePartner}
                />
            )}

            {/* Industry Partners Tab */}
            {activeTab === "industry" && (
                <DataTable
                    title="Industry Partners"
                    data={industryPartners}
                    columns={[
                        {
                            header: "Logo",
                            accessorKey: "logo_url",
                            cell: (item) => (
                                <div className="relative w-12 h-12 bg-black/5 rounded p-1 flex items-center justify-center">
                                    {item.logo_url ? (
                                        <Image
                                            src={item.logo_url.startsWith('/uploads/') ? `/api${item.logo_url}` : item.logo_url}
                                            alt={item.name}
                                            fill
                                            className="object-contain p-1"
                                        />
                                    ) : (
                                        <Briefcase size={20} className="text-gray-400" />
                                    )}
                                </div>
                            )
                        },
                        { header: "Partner Name", accessorKey: "name" },
                        { header: "Website", accessorKey: "website_url" },
                        { header: "Order", accessorKey: "order_index" },
                        {
                            header: "Status",
                            accessorKey: "is_active",
                            cell: (item) => (
                                <span className={`px-2 py-1 rounded text-xs ${item.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                                    {item.is_active ? 'Active' : 'Inactive'}
                                </span>
                            )
                        }
                    ]}
                    onCreate={() => handleCreatePartner("industry")}
                    onEdit={handleEditPartner}
                    onDelete={handleDeletePartner}
                />
            )}

            {/* University Partnerships Tab */}
            {activeTab === "partnerships" && (
                <DataTable
                    title="University Partnerships"
                    data={partnerships}
                    columns={[
                        { header: "University", accessorKey: "university_name" },
                        { header: "Country", accessorKey: "country" },
                        { header: "Type", accessorKey: "collaboration_type" },
                        {
                            header: "Featured",
                            accessorKey: "is_featured",
                            cell: (item) => item.is_featured ? "⭐" : ""
                        },
                        {
                            header: "Status",
                            accessorKey: "is_active",
                            cell: (item) => (
                                <span className={`px-2 py-1 rounded text-xs ${item.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                                    {item.is_active ? 'Active' : 'Inactive'}
                                </span>
                            )
                        }
                    ]}
                    onCreate={handleCreatePartnership}
                    onEdit={handleEditPartnership}
                    onDelete={handleDeletePartnership}
                />
            )}

            {/* Requests Tab */}
            {activeTab === "requests" && (
                <div className="space-y-4">
                    {requests.length === 0 ? (
                        <p className="text-gray-500 italic">No collaboration requests yet.</p>
                    ) : (
                        requests.map(req => (
                            <div key={req.id} className="bg-white rounded-lg border p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="font-medium">{req.name}</h3>
                                        <p className="text-sm text-gray-500">{req.email}</p>
                                        {req.organization && (
                                            <p className="text-sm text-gray-500">{req.organization} - {req.position}</p>
                                        )}
                                    </div>
                                    <span className={`px-3 py-1 rounded text-xs font-bold ${req.status === 'approved' ? 'bg-green-100 text-green-800' :
                                        req.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                            req.status === 'reviewed' ? 'bg-blue-100 text-blue-800' :
                                                'bg-yellow-100 text-yellow-800'
                                        }`}>
                                        {req.status}
                                    </span>
                                </div>
                                {req.research_area && (
                                    <p className="text-sm mb-2"><strong>Research Area:</strong> {req.research_area}</p>
                                )}
                                {req.proposal_summary && (
                                    <p className="text-sm text-gray-600 mb-4">{req.proposal_summary}</p>
                                )}
                                <div className="flex gap-2 pt-4 border-t">
                                    <Button variant="outline" onClick={() => handleUpdateRequestStatus(req, 'reviewed')}>
                                        Mark Reviewed
                                    </Button>
                                    <Button variant="solid" onClick={() => handleUpdateRequestStatus(req, 'approved')}>
                                        Approve
                                    </Button>
                                    <Button variant="outline" onClick={() => handleUpdateRequestStatus(req, 'rejected')}>
                                        Reject
                                    </Button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}

            {/* University Partnership Modal */}
            {partnershipModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
                    <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-[700px] my-auto max-h-[90vh] overflow-y-auto">
                        <h2 className="text-xl font-serif mb-6">
                            {editingPartnership ? "Edit University Partnership" : "New University Partnership"}
                        </h2>
                        <form onSubmit={handleSavePartnership} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">University Name *</label>
                                <input
                                    required
                                    value={partnershipForm.university_name || ""}
                                    onChange={e => setPartnershipForm({ ...partnershipForm, university_name: e.target.value })}
                                    className="w-full border p-2 rounded"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Country</label>
                                    <input
                                        value={partnershipForm.country || ""}
                                        onChange={e => setPartnershipForm({ ...partnershipForm, country: e.target.value })}
                                        className="w-full border p-2 rounded"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Collaboration Type</label>
                                    <input
                                        value={partnershipForm.collaboration_type || ""}
                                        onChange={e => setPartnershipForm({ ...partnershipForm, collaboration_type: e.target.value })}
                                        className="w-full border p-2 rounded"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Start Year</label>
                                    <input
                                        type="number"
                                        value={partnershipForm.start_year || ""}
                                        onChange={e => setPartnershipForm({ ...partnershipForm, start_year: parseInt(e.target.value) || new Date().getFullYear() })}
                                        className="w-full border p-2 rounded"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">End Year</label>
                                    <input
                                        type="number"
                                        placeholder="Ongoing"
                                        value={partnershipForm.end_year ?? ""}
                                        onChange={e => setPartnershipForm({ ...partnershipForm, end_year: e.target.value ? parseInt(e.target.value) : null })}
                                        className="w-full border p-2 rounded"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Projects Count</label>
                                    <input
                                        type="number"
                                        value={partnershipForm.projects_count ?? 0}
                                        onChange={e => setPartnershipForm({ ...partnershipForm, projects_count: parseInt(e.target.value) || 0 })}
                                        className="w-full border p-2 rounded"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Description</label>
                                <textarea
                                    value={partnershipForm.description || ""}
                                    onChange={e => setPartnershipForm({ ...partnershipForm, description: e.target.value })}
                                    className="w-full border p-2 rounded h-24"
                                />
                            </div>

                            {/* Logo Upload */}
                            <div>
                                <label className="block text-sm font-medium mb-1">Logo</label>
                                {logoPreview && (
                                    <div className="relative w-24 h-24 mb-2 border rounded p-2 bg-gray-50 flex items-center justify-center">
                                        <Image
                                            src={logoPreview.startsWith('/uploads/') ? `/api${logoPreview}` : logoPreview}
                                            alt="Logo Preview"
                                            fill
                                            className="object-contain p-1"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => { setLogoFile(null); setLogoPreview(""); }}
                                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"
                                        >
                                            <X size={12} />
                                        </button>
                                    </div>
                                )}
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={e => {
                                        const file = e.target.files?.[0];
                                        if (file) {
                                            setLogoFile(file);
                                            setLogoPreview(URL.createObjectURL(file));
                                        }
                                    }}
                                    className="w-full border p-2 rounded text-sm"
                                />
                            </div>

                            <div className="flex gap-4">
                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={partnershipForm.is_active}
                                        onChange={e => setPartnershipForm({ ...partnershipForm, is_active: e.target.checked })}
                                    />
                                    <span className="text-sm">Active</span>
                                </label>
                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={partnershipForm.is_featured}
                                        onChange={e => setPartnershipForm({ ...partnershipForm, is_featured: e.target.checked })}
                                    />
                                    <span className="text-sm">Featured (⭐)</span>
                                </label>
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t">
                                <Button type="button" variant="outline" onClick={() => setPartnershipModal(false)}>Cancel</Button>
                                <Button type="submit" variant="solid">
                                    <Save size={16} className="mr-2" />
                                    Save
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Government / Industry Partner Modal */}
            {partnerModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
                    <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-[620px] my-auto max-h-[90vh] overflow-y-auto">
                        <h2 className="text-xl font-serif mb-6">
                            {editingPartner
                                ? `Edit ${partnerTypeTarget === "government" ? "Government" : "Industry"} Partner`
                                : `New ${partnerTypeTarget === "government" ? "Government" : "Industry"} Partner`}
                        </h2>
                        <form onSubmit={handleSavePartner} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Partner Name *</label>
                                <input
                                    required
                                    value={partnerForm.name || ""}
                                    onChange={e => setPartnerForm({ ...partnerForm, name: e.target.value })}
                                    className="w-full border p-2 rounded"
                                    placeholder="e.g. BSSN or PT ACSI"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Website URL</label>
                                    <input
                                        value={partnerForm.website_url || ""}
                                        onChange={e => setPartnerForm({ ...partnerForm, website_url: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        placeholder="https://..."
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Display Order</label>
                                    <input
                                        type="number"
                                        value={partnerForm.order_index ?? 0}
                                        onChange={e => setPartnerForm({ ...partnerForm, order_index: parseInt(e.target.value) || 0 })}
                                        className="w-full border p-2 rounded"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Description (Optional)</label>
                                <textarea
                                    value={partnerForm.description || ""}
                                    onChange={e => setPartnerForm({ ...partnerForm, description: e.target.value })}
                                    className="w-full border p-2 rounded h-20"
                                    placeholder="Brief info about the partner"
                                />
                            </div>

                            {/* Logo Upload */}
                            <div>
                                <label className="block text-sm font-medium mb-1">Logo</label>
                                {partnerLogoPreview && (
                                    <div className="relative w-24 h-24 mb-2 border rounded p-2 bg-gray-50 flex items-center justify-center">
                                        <Image
                                            src={partnerLogoPreview.startsWith('/uploads/') ? `/api${partnerLogoPreview}` : partnerLogoPreview}
                                            alt="Logo Preview"
                                            fill
                                            className="object-contain p-1"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => { setPartnerLogoFile(null); setPartnerLogoPreview(""); }}
                                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"
                                        >
                                            <X size={12} />
                                        </button>
                                    </div>
                                )}
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={e => {
                                        const file = e.target.files?.[0];
                                        if (file) {
                                            setPartnerLogoFile(file);
                                            setPartnerLogoPreview(URL.createObjectURL(file));
                                        }
                                    }}
                                    className="w-full border p-2 rounded text-sm"
                                />
                            </div>

                            <div>
                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={partnerForm.is_active}
                                        onChange={e => setPartnerForm({ ...partnerForm, is_active: e.target.checked })}
                                    />
                                    <span className="text-sm">Active</span>
                                </label>
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t">
                                <Button type="button" variant="outline" onClick={() => setPartnerModal(false)}>Cancel</Button>
                                <Button type="submit" variant="solid">
                                    <Save size={16} className="mr-2" />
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
