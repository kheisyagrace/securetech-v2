"use client";

import Button from "@/components/ui/Button";
import { Edit, Trash2 } from "lucide-react";

interface Column<T> {
    header: string;
    accessorKey: keyof T;
    cell?: (item: T) => React.ReactNode;
}

interface DataTableProps<T> {
    data: T[];
    columns: Column<T>[];
    onEdit: (item: T) => void;
    onDelete: (item: T) => void;
    title: string;
    onCreate: () => void;
}

export default function DataTable<T extends { id: number | string }>({
    data,
    columns,
    onEdit,
    onDelete,
    title,
    onCreate,
}: DataTableProps<T>) {
    return (
        <div className="bg-white rounded-lg shadow-sm border border-border overflow-hidden">
            <div className="p-6 border-b border-border flex justify-between items-center bg-surface">
                <h2 className="font-serif text-xl">{title}</h2>
                <Button variant="solid" onClick={onCreate}>
                    Create New
                </Button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="bg-surface-secondary border-b border-border">
                            {columns.map((col, idx) => (
                                <th key={idx} className="px-6 py-3 font-medium text-text-secondary">
                                    {col.header}
                                </th>
                            ))}
                            <th className="px-6 py-3 font-medium text-text-secondary text-right">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {data.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length + 1} className="px-6 py-8 text-center text-text-secondary">
                                    No records found.
                                </td>
                            </tr>
                        ) : (
                            data.map((item) => (
                                <tr key={item.id} className="hover:bg-surface transition-colors">
                                    {columns.map((col, idx) => (
                                        <td key={idx} className="px-6 py-4">
                                            {col.cell ? col.cell(item) : String(item[col.accessorKey])}
                                        </td>
                                    ))}
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => onEdit(item)}
                                                className="p-2 text-text-secondary hover:text-accent transition-colors"
                                                title="Edit"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => onDelete(item)}
                                                className="p-2 text-text-secondary hover:text-red-600 transition-colors"
                                                title="Delete"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
