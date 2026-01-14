"use client";

import { useState, useEffect } from "react";
import DataTable from "@/components/admin/DataTable";
import Button from "@/components/ui/Button";
import { toast } from "sonner";
import api from "@/lib/api";

interface User {
    id: number;
    name: string;
    email: string;
    role: string;
    is_active: boolean;
    created_at: string;
}

export default function AdminUsersPage() {
    const [data, setData] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [openModal, setOpenModal] = useState(false);
    const [editingItem, setEditingItem] = useState<User | null>(null);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "user",
    });

    const fetchData = async () => {
        try {
            const result = await api.get<User[]>('/users/');
            if (result.success) {
                setData(result.data || []);
            }
        } catch (error) {
            console.error("Failed to fetch users:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleCreate = () => {
        setEditingItem(null);
        setFormData({ name: "", email: "", password: "", role: "user" });
        setOpenModal(true);
    };

    const handleEdit = (item: User) => {
        setEditingItem(item);
        setFormData({
            name: item.name || "",
            email: item.email || "",
            password: "",
            role: item.role || "user",
        });
        setOpenModal(true);
    };

    const handleDelete = async (item: User) => {
        if (!confirm("Delete this user?")) return;
        // Note: User deletion might need a separate admin endpoint
        toast.error("User deletion not implemented yet");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            if (!editingItem) {
                // Create user
                const result = await api.post('/auth/register', formData);
                if (result.success) {
                    setOpenModal(false);
                    toast.success("User created successfully");
                    fetchData();
                } else {
                    toast.error(result.error || "Failed to create user");
                }
            } else {
                // Update user
                // Only send password if it's set
                const updateData = { ...formData };
                if (!updateData.password) {
                    delete (updateData as any).password;
                }

                const result = await api.put(`/users/${editingItem.id}`, updateData);

                if (result.success) {
                    setOpenModal(false);
                    toast.success("User updated successfully");
                    fetchData();
                } else {
                    toast.error(result.error || "Failed to update user");
                }
            }
        } catch (error: any) {
            toast.error(error.message || "Operation failed");
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="pb-20">
            <h1 className="font-serif text-3xl mb-8">User Management</h1>

            <DataTable
                title="Users"
                data={data}
                columns={[
                    { header: "Name", accessorKey: "name" },
                    { header: "Email", accessorKey: "email" },
                    {
                        header: "Role",
                        accessorKey: "role",
                        cell: (item) => (
                            <span className={`px-2 py-1 rounded text-xs font-bold ${item.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'
                                }`}>
                                {item.role}
                            </span>
                        )
                    },
                    {
                        header: "Joined",
                        accessorKey: "created_at",
                        cell: (item) => item.created_at ? new Date(item.created_at).toLocaleDateString() : "-"
                    }
                ]}
                onCreate={handleCreate}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            {openModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <div className="bg-white p-8 rounded-lg shadow-xl w-full mx-4">
                        <h2 className="text-xl font-serif mb-6">{editingItem ? "Edit User" : "New User"}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Name</label>
                                <input
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full border p-2 rounded"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Email</label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full border p-2 rounded"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Password {editingItem && <span className="text-gray-500 font-normal">(Leave blank to keep current)</span>}
                                </label>
                                <input
                                    type="password"
                                    value={formData.password}
                                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                                    className="w-full border p-2 rounded"
                                    required={!editingItem}
                                    minLength={6}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Role</label>
                                <select
                                    value={formData.role}
                                    onChange={e => setFormData({ ...formData, role: e.target.value })}
                                    className="w-full border p-2 rounded bg-white"
                                >
                                    <option value="user">User</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                            <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
                                <Button variant="outline" type="button" onClick={() => setOpenModal(false)}>Cancel</Button>
                                <Button variant="solid" type="submit">
                                    {editingItem ? 'Update' : 'Create User'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
