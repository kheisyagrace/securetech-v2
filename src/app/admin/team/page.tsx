"use client";

import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Upload, X } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";

interface TeamMember {
    id: number;
    name: string;
    title?: string;
    role: string;
    bio?: string;
    email?: string;
    specialization?: string[];
    photo_url?: string;
    is_active: boolean;
}

const PREDEFINED_ROLES = [
    "Principal Investigator",
    "Research Fellow",
    "Researcher Assistant",
    "PhD Student",
    "Master Student",
    "Distinguished Alumni",
];

export default function AdminTeamPage() {
    const [data, setData] = useState<TeamMember[]>([]);
    const [loading, setLoading] = useState(true);
    const [openModal, setOpenModal] = useState(false);
    const [editingItem, setEditingItem] = useState<TeamMember | null>(null);

    const [formData, setFormData] = useState({
        name: "",
        role: "",
        title: "",
        bio: "",
        email: "",
        specialization: [] as string[],
        photo_url: "",
        is_active: true,
    });

    const [specializationInput, setSpecializationInput] = useState("");
    const [photoFile, setPhotoFile] = useState<File | null>(null);
    const [photoPreview, setPhotoPreview] = useState("");
    const [uploading, setUploading] = useState(false);

    const fetchData = async () => {
        try {
            const result = await api.get(`/admin/team`);
            if (result.success && result.data) {
                setData(result.data as TeamMember[]);
            }
        } catch (error) {
            console.error("Failed to fetch team:", error);
            toast.error("Failed to fetch team members");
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
            role: "",
            title: "",
            bio: "",
            email: "",
            specialization: [],
            photo_url: "",
            is_active: true,
        });
        setPhotoFile(null);
        setPhotoPreview("");
        setOpenModal(true);
    };

    const handleEdit = (item: TeamMember) => {
        setEditingItem(item);
        setFormData({
            name: item.name,
            role: item.role,
            title: item.title || "",
            bio: item.bio || "",
            email: item.email || "",
            specialization: item.specialization || [],
            photo_url: item.photo_url || "",
            is_active: item.is_active,
        });
        setPhotoPreview(item.photo_url || "");
        setPhotoFile(null);
        setOpenModal(true);
    };

    const handleDelete = async (item: TeamMember) => {
        if (!confirm("Delete this team member?")) return;
        try {
            const result = await api.delete(`/admin/team/${item.id}`);
            if (result.success) {
                toast.success("Team member deleted successfully");
                fetchData();
            } else {
                toast.error(result.error || "Failed to delete member");
            }
        } catch (e) {
            toast.error("Failed to delete member");
        }
    };

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // Validate file type
            if (!["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(file.type)) {
                toast.error("Invalid file type. Only JPG, PNG, and WEBP are allowed.");
                return;
            }

            // Validate file size (5MB)
            if (file.size > 5 * 1024 * 1024) {
                toast.error("File size too large. Maximum size is 5MB.");
                return;
            }

            setPhotoFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPhotoPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const uploadPhoto = async (): Promise<string | null> => {
        if (!photoFile) return formData.photo_url || null;

        try {
            setUploading(true);
            const formDataUpload = new FormData();
            formDataUpload.append("photo", photoFile);

            const response = await fetch("/api/upload/team-photo", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem("access_token")}`,
                },
                body: formDataUpload,
            });

            const data = await response.json();
            if (data.success) {
                return data.data.url;
            }
            return null;
        } catch (error) {
            console.error("Error uploading photo:", error);
            toast.error("Failed to upload photo");
            return null;
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        if (!formData.name || !formData.role) {
            toast.error("Name and role are required");
            return;
        }

        try {
            // Upload photo if new file selected
            let photo_url = formData.photo_url;
            if (photoFile) {
                const uploadedUrl = await uploadPhoto();
                if (uploadedUrl) {
                    photo_url = uploadedUrl;
                }
            }

            const payload = {
                ...formData,
                photo_url,
            };

            const endpoint = editingItem ? `/admin/team/${editingItem.id}` : `/admin/team`;
            const result = editingItem
                ? await api.put(endpoint, payload)
                : await api.post(endpoint, payload);

            if (result.success) {
                setOpenModal(false);
                toast.success(editingItem ? "Team member updated successfully" : "Team member added successfully");
                fetchData();
            } else {
                toast.error(result.error || "Failed to save member");
            }
        } catch (error) {
            toast.error("Failed to save member");
        }
    };

    const addSpecialization = () => {
        if (specializationInput.trim()) {
            setFormData({
                ...formData,
                specialization: [...formData.specialization, specializationInput.trim()],
            });
            setSpecializationInput("");
        }
    };

    const removeSpecialization = (index: number) => {
        setFormData({
            ...formData,
            specialization: formData.specialization.filter((_, i) => i !== index),
        });
    };

    if (loading) return <div className="p-8">Loading...</div>;

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="font-serif text-3xl">Team Management</h1>
                <button
                    onClick={handleCreate}
                    className="flex items-center gap-2 px-4 py-2 bg-cyan-800 text-white rounded-lg hover:bg-cyan-900 transition"
                >
                    <Plus size={20} />
                    Add Team Member
                </button>
            </div>

            {/* Team Members Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Photo</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {data.map((member) => (
                            <tr key={member.id}>
                                <td className="px-6 py-4">
                                    <div className="h-10 w-10 rounded-full overflow-hidden bg-gray-200">
                                        {member.photo_url ? (
                                            <img src={member.photo_url} alt={member.name} className="h-full w-full object-cover" />
                                        ) : (
                                            <div className="h-full w-full flex items-center justify-center text-gray-400">
                                                <Upload size={20} />
                                            </div>
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-sm font-medium text-gray-900">{member.name}</div>
                                    {member.title && <div className="text-sm text-gray-500">{member.title}</div>}
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">{member.role}</span>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">{member.email || "-"}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 text-xs rounded-full ${member.is_active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                                        {member.is_active ? "Active" : "Inactive"}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <button onClick={() => handleEdit(member)} className="text-cyan-600 hover:text-cyan-900 mr-4">
                                        <Edit size={18} />
                                    </button>
                                    <button onClick={() => handleDelete(member)} className="text-red-600 hover:text-red-900">
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {openModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <div className="bg-white p-8 rounded-lg shadow-xl w-full max-h-[90vh] overflow-y-auto">
                        <h2 className="text-xl font-serif mb-6">{editingItem ? "Edit Team Member" : "New Team Member"}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Photo Upload */}
                            <div>
                                <label className="block text-sm font-medium mb-2">Photo</label>
                                <div className="flex items-center gap-4">
                                    <div className="h-24 w-24 rounded-lg overflow-hidden bg-gray-200 border-2 border-dashed border-gray-300">
                                        {photoPreview ? (
                                            <img src={photoPreview} alt="Preview" className="h-full w-full object-cover" />
                                        ) : (
                                            <div className="h-full w-full flex items-center justify-center text-gray-400">
                                                <Upload size={32} />
                                            </div>
                                        )}
                                    </div>
                                    <div>
                                        <input
                                            type="file"
                                            accept="image/jpeg,image/jpg,image/png,image/webp"
                                            onChange={handlePhotoChange}
                                            className="hidden"
                                            id="photo-upload"
                                        />
                                        <label htmlFor="photo-upload" className="cursor-pointer px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition inline-block">
                                            Choose Photo
                                        </label>
                                        <p className="text-xs text-gray-500 mt-1">JPG, PNG, or WEBP (max 5MB)</p>
                                    </div>
                                </div>
                            </div>

                            {/* Name */}
                            <div>
                                <label className="block text-sm font-medium mb-1">Name <span className="text-red-500">*</span></label>
                                <input
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full border p-2 rounded"
                                    required
                                />
                            </div>

                            {/* Title */}
                            <div>
                                <label className="block text-sm font-medium mb-1">Title</label>
                                <input
                                    value={formData.title}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full border p-2 rounded"
                                    placeholder="e.g., S.Si., M.Kom., CISSP"
                                />
                            </div>

                            {/* Role - Dropdown + Custom Input */}
                            <div>
                                <label className="block text-sm font-medium mb-1">Role <span className="text-red-500">*</span></label>
                                <div className="grid grid-cols-2 gap-2">
                                    <select
                                        value={formData.role}
                                        onChange={e => setFormData({ ...formData, role: e.target.value })}
                                        className="w-full border p-2 rounded bg-white"
                                    >
                                        <option value="">Select role...</option>
                                        {PREDEFINED_ROLES.map(role => (
                                            <option key={role} value={role}>{role}</option>
                                        ))}
                                    </select>
                                    <input
                                        value={formData.role}
                                        onChange={e => setFormData({ ...formData, role: e.target.value })}
                                        className="w-full border p-2 rounded"
                                        placeholder="Or type custom role..."
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-medium mb-1">Email</label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full border p-2 rounded"
                                />
                            </div>

                            {/* Specialization Tags */}
                            <div>
                                <label className="block text-sm font-medium mb-1">Specialization</label>
                                <div className="flex gap-2 mb-2">
                                    <input
                                        type="text"
                                        value={specializationInput}
                                        onChange={e => setSpecializationInput(e.target.value)}
                                        onKeyPress={e => e.key === "Enter" && (e.preventDefault(), addSpecialization())}
                                        className="flex-1 border p-2 rounded"
                                        placeholder="Add specialization..."
                                    />
                                    <button type="button" onClick={addSpecialization} className="px-4 py-2 bg-gray-100 rounded hover:bg-gray-200">
                                        Add
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {formData.specialization.map((spec, index) => (
                                        <span key={index} className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                                            {spec}
                                            <button type="button" onClick={() => removeSpecialization(index)} className="hover:text-blue-900">
                                                <X size={14} />
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Bio */}
                            <div>
                                <label className="block text-sm font-medium mb-1">Bio</label>
                                <textarea
                                    value={formData.bio}
                                    onChange={e => setFormData({ ...formData, bio: e.target.value })}
                                    className="w-full border p-2 rounded h-24"
                                />
                            </div>

                            {/* Active Status */}
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="is_active"
                                    checked={formData.is_active}
                                    onChange={e => setFormData({ ...formData, is_active: e.target.checked })}
                                    className="h-4 w-4"
                                />
                                <label htmlFor="is_active" className="text-sm font-medium">Active</label>
                            </div>

                            {/* Actions */}
                            <div className="flex justify-end gap-3 mt-6">
                                <button type="button" onClick={() => setOpenModal(false)} className="px-4 py-2 bg-gray-100 rounded hover:bg-gray-200">
                                    Cancel
                                </button>
                                <button type="submit" disabled={uploading} className="px-4 py-2 bg-cyan-800 text-white rounded hover:bg-cyan-900 disabled:opacity-50">
                                    {uploading ? "Uploading..." : "Save"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
