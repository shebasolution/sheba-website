import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { User } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
    DataTable,
    TableBody,
    TableCell,
    TableEmptyState,
    TableHead,
    TableHeadCell,
    TableRow,
} from '@/components/ui/table';
import { Plus, Trash2, Users, ShieldCheck, KeyRound, Save, X } from 'lucide-react';

interface UsersProps {
    users?: User[];
    roles?: Array<{ id: number; name: string }>;
}

export default function Index({ users = [], roles = [] }: UsersProps) {
    const userList = users ?? [];
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { data, setData, post, reset, errors } = useForm({
        name: '',
        email: '',
        password: '',
        role: 'editor',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/users', {
            onSuccess: () => {
                setIsModalOpen(false);
                reset();
            },
        });
    };

    const handleDelete = (id: number) => {
        if (confirm('Delete this user account?')) {
            router.delete(`/admin/users/${id}`);
        }
    };

    return (
        <AdminLayout
            title="Users & Granular Roles (RBAC)"
            subtitle="Manage administrative accounts, assign roles (Super Admin, Admin, Editor, Sales), and enforce 2FA."
            action={
                <Button onClick={() => setIsModalOpen(true)} size="sm">
                    <Plus className="w-4 h-4 mr-1.5" />
                    New Staff User
                </Button>
            }
        >
            <Head title="Users & RBAC - Sheba Admin" />

            <DataTable>
                <TableHead>
                    <tr>
                        <TableHeadCell>Staff Name / Email</TableHeadCell>
                        <TableHeadCell>Assigned Role</TableHeadCell>
                        <TableHeadCell>2FA Hardening</TableHeadCell>
                        <TableHeadCell>Created</TableHeadCell>
                        <TableHeadCell className="text-right">Action</TableHeadCell>
                    </tr>
                </TableHead>
                <TableBody>
                    {userList.length > 0 ? (
                        userList.map((u) => (
                            <TableRow key={u.id}>
                                <TableCell>
                                    <div className="flex items-center gap-2.5">
                                        <div className="w-8 h-8 rounded-full bg-brand-500/12 border border-brand-500/20 text-brand-600 dark:text-brand-400 font-bold flex items-center justify-center text-xs shrink-0">
                                            {u.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <div className="font-bold text-slate-900 dark:text-white">{u.name}</div>
                                            <div className="text-[11px] text-slate-500 dark:text-slate-400">{u.email}</div>
                                        </div>
                                    </div>
                                </TableCell>

                                <TableCell>
                                    <Badge variant="brand" className="capitalize text-[10px] font-mono">
                                        {(u.role || 'admin').replace('_', ' ')}
                                    </Badge>
                                </TableCell>

                                <TableCell>
                                    <Badge
                                        variant={u.two_factor_enabled ? 'success' : 'outline'}
                                        className="inline-flex items-center gap-1 text-[10px]"
                                    >
                                        <ShieldCheck className="w-3 h-3" />
                                        <span>{u.two_factor_enabled ? 'Enforced' : 'Optional'}</span>
                                    </Badge>
                                </TableCell>

                                <TableCell className="text-slate-500 dark:text-slate-400 text-[11px] whitespace-nowrap">
                                    {u.created_at ? new Date(u.created_at).toLocaleDateString() : 'N/A'}
                                </TableCell>

                                <TableCell className="text-right">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="h-7 w-7 p-0 text-red-500 hover:text-red-600 hover:border-red-500/40"
                                        onClick={() => handleDelete(u.id)}
                                        title="Delete User"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableEmptyState
                            colSpan={5}
                            icon={<Users className="w-5 h-5" />}
                            title="No staff users found"
                            description="Create a staff account with an RBAC role to manage access."
                        />
                    )}
                </TableBody>
            </DataTable>

            {/* MODAL */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
                    <Card className="w-full max-w-md p-6 space-y-4 shadow-2xl">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                            <h3 className="font-bold text-base text-slate-900 dark:text-white">
                                Create Staff User
                            </h3>
                            <button onClick={() => setIsModalOpen(false)}>
                                <X className="w-5 h-5 text-slate-400" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Full Name *
                                </label>
                                <Input
                                    required
                                    placeholder="e.g. Bethlehem Assefa"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                />
                                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Corporate Email *
                                </label>
                                <Input
                                    required
                                    type="email"
                                    placeholder="bethlehem@shebasolutions.com"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                />
                                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Initial Password * (min 8 chars)
                                </label>
                                <Input
                                    required
                                    type="password"
                                    placeholder="••••••••••••"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                />
                                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Role Assignment *
                                </label>
                                <select
                                    className="w-full px-3 py-2 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100"
                                    value={data.role}
                                    onChange={(e) => setData('role', e.target.value)}
                                >
                                    <option value="editor">Editor (Content CMS)</option>
                                    <option value="sales">Sales (Leads & CRM)</option>
                                    <option value="admin">Administrator (CMS + CRM)</option>
                                    <option value="super_admin">Super Administrator (Full System)</option>
                                </select>
                            </div>

                            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
                                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit">
                                    <Save className="w-4 h-4 mr-1.5" />
                                    Create User
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}
        </AdminLayout>
    );
}
