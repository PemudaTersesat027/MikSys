import { useMemo, useState } from "react";
import { Head } from "@inertiajs/react";

import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Button } from "@/Components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/Components/ui/table";

import {
    Search,
    Plus,
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    Wifi,
    MoreHorizontal,
} from "lucide-react";

export default function HotspotUserPage({ users = [] }) {
    const [search, setSearch] = useState("");
    const [perPage, setPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    // Search
    const filteredUsers = useMemo(() => {
        return users.filter((user) => {
            const keyword = search.toLowerCase();

            return (
                user.name?.toLowerCase().includes(keyword) ||
                user.profile?.toLowerCase().includes(keyword)
            );
        });
    }, [users, search]);

    // Pagination
    const totalPages = Math.ceil(filteredUsers.length / perPage);

    const paginatedUsers = useMemo(() => {
        const start = (currentPage - 1) * perPage;
        return filteredUsers.slice(start, start + perPage);
    }, [filteredUsers, currentPage, perPage]);

    const startItem =
        filteredUsers.length === 0 ? 0 : (currentPage - 1) * perPage + 1;

    const endItem = Math.min(
        currentPage * perPage,
        filteredUsers.length
    );

    const changePerPage = (value) => {
        setPerPage(Number(value));
        setCurrentPage(1);
    };

    const changeSearch = (value) => {
        setSearch(value);
        setCurrentPage(1);
    };

    return (
        <AuthenticatedLayout>
            <Head title="Hotspot User" />

            <div className="space-y-5 p-4 md:p-6">

                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="text-xl font-semibold tracking-tight text-slate-900">
                                Hotspot Users
                            </h1>

                            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                                {users.length} Users
                            </span>
                        </div>

                        <p className="mt-1 text-sm text-slate-500">
                            Manage hotspot users and voucher accounts.
                        </p>
                    </div>

                    <Button className="h-10 gap-2 bg-emerald-600 px-4 font-medium text-white hover:bg-emerald-700">
                        <Plus size={17} />
                        Generate Voucher
                    </Button>
                </div>

                {/* Table Card */}
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

                    {/* Toolbar */}
                    <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="text-sm font-semibold text-slate-800">
                                User List
                            </h2>
                            <p className="mt-0.5 text-xs text-slate-500">
                                List of registered hotspot accounts.
                            </p>
                        </div>

                        <div className="relative w-full sm:w-64">
                            <Search
                                size={16}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="text"
                                placeholder="Search username or profile..."
                                value={search}
                                onChange={(e) => changeSearch(e.target.value)}
                                className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/10"
                            />
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-slate-50/70 hover:bg-slate-50/70">
                                    <TableHead className="w-16 pl-5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                                        No.
                                    </TableHead>

                                    <TableHead className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                        Username
                                    </TableHead>

                                    <TableHead className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                        Profile
                                    </TableHead>

                                    <TableHead className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                        Uptime
                                    </TableHead>

                                    <TableHead className="w-20 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                                        Action
                                    </TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {paginatedUsers.length > 0 ? (
                                    paginatedUsers.map((user, index) => (
                                        <TableRow
                                            key={user.id ?? user.name}
                                            className="transition-colors hover:bg-slate-50/70"
                                        >
                                            <TableCell className="pl-5 text-sm text-slate-400">
                                                {(currentPage - 1) * perPage + index + 1}
                                            </TableCell>

                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                                                        <Wifi size={16} />
                                                    </div>

                                                    <span className="text-sm font-medium text-slate-800">
                                                        {user.name}
                                                    </span>
                                                </div>
                                            </TableCell>

                                            <TableCell>
                                                <span className="inline-flex rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                                                    {user.profile || "-"}
                                                </span>
                                            </TableCell>

                                            <TableCell>
                                                <span className="text-sm tabular-nums text-slate-600">
                                                    {user.uptime || "-"}
                                                </span>
                                            </TableCell>

                                            <TableCell className="text-right">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8 text-slate-500 hover:bg-slate-100"
                                                >
                                                    <MoreHorizontal size={18} />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell
                                            colSpan={5}
                                            className="h-32 text-center"
                                        >
                                            <div className="flex flex-col items-center gap-2">
                                                <Search
                                                    size={24}
                                                    className="text-slate-300"
                                                />
                                                <p className="text-sm font-medium text-slate-600">
                                                    No users found
                                                </p>
                                                <p className="text-xs text-slate-400">
                                                    Try another search keyword.
                                                </p>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>

                    {/* Pagination */}
                    <div className="flex flex-col gap-4 border-t border-slate-100 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">

                        <div className="flex items-center gap-2 text-xs text-slate-500">
                            <span>Rows per page</span>

                            <select
                                value={perPage}
                                onChange={(e) => changePerPage(e.target.value)}
                                className="h-8 rounded-md border border-slate-200 bg-white px-2 text-xs font-medium text-slate-700 outline-none focus:border-emerald-500"
                            >
                                {[10, 25, 50, 100].map((value) => (
                                    <option key={value} value={value}>
                                        {value}
                                    </option>
                                ))}
                            </select>

                            <span className="ml-2">
                                {startItem}-{endItem} of {filteredUsers.length}
                            </span>
                        </div>

                        <div className="flex items-center justify-between gap-1 sm:justify-end">
                            <span className="mr-3 text-xs text-slate-500">
                                Page {currentPage} of {Math.max(totalPages, 1)}
                            </span>

                            <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage(1)}
                            >
                                <ChevronsLeft size={15} />
                            </Button>

                            <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage((p) => p - 1)}
                            >
                                <ChevronLeft size={15} />
                            </Button>

                            <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                disabled={currentPage >= totalPages}
                                onClick={() => setCurrentPage((p) => p + 1)}
                            >
                                <ChevronRight size={15} />
                            </Button>

                            <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                disabled={currentPage >= totalPages}
                                onClick={() => setCurrentPage(totalPages)}
                            >
                                <ChevronsRight size={15} />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
