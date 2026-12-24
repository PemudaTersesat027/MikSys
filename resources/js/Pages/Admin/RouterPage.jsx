import { useState } from "react";
import { Head, useForm, router } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogCancel,
} from "@/Components/ui/alert-dialog";

import {
    Plus,
    Router as RouterIcon,
    Search,
    Pencil,
    Trash2,
    Eye,
    EyeOff,
    Server,
    Wifi,
    X,
} from "lucide-react";

export default function RouterPage({ routers = [] }) {
    const [open, setOpen] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [search, setSearch] = useState("");
    const [editingRouter, setEditingRouter] = useState(null);

    const { data, setData, post, put, processing, errors, reset, clearErrors } =
        useForm({
            name: "",
            host: "",
            username: "",
            password: "",
            port: "8728",
        });

    // Open create dialog
    const handleCreate = () => {
        setEditingRouter(null);
        reset();
        clearErrors();
        setShowPassword(false);
        setOpen(true);
    };

    // Open edit dialog
    const handleEdit = (item) => {
        setEditingRouter(item);

        setData({
            name: item.name ?? "",
            host: item.host ?? "",
            username: item.username ?? "",
            password: "",
            port: String(item.port ?? "8728"),
        });

        clearErrors();
        setShowPassword(false);
        setOpen(true);
    };

    // Close dialog
    const handleClose = () => {
        if (processing) return;

        setOpen(false);
        setEditingRouter(null);
        setShowPassword(false);
        reset();
        clearErrors();
    };

    // Submit form
    const handleSubmit = (e) => {
        e.preventDefault();

        const options = {
            preserveScroll: true,
            onSuccess: () => {
                setOpen(false);
                setEditingRouter(null);
                reset();
                clearErrors();
                setShowPassword(false);
            },
        };

        if (editingRouter) {
            put(route("admin.router.update", editingRouter.id), options);
        } else {
            post(route("admin.router.store"), options);
        }
    };

    // Delete router
    const handleDelete = (id) => {
        if (!window.confirm("Yakin ingin menghapus router ini?")) {
            return;
        }

        router.delete(route("admin.router.destroy", id), {
            preserveScroll: true,
        });
    };

    // Search
    const filteredRouters = (routers ?? []).filter((item) =>
        [item.name, item.host, item.username, item.port]
            .join(" ")
            .toLowerCase()
            .includes(search.toLowerCase()),
    );

    const inputClass = (field) => `
        w-full rounded-xl border bg-white px-3.5 py-2.5
        text-sm text-slate-800 outline-none transition
        placeholder:text-slate-400
        focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10
        ${errors[field] ? "border-red-400" : "border-slate-200"}
    `;

    return (
        <AuthenticatedLayout
            header={
                <div>
                    <h1 className="text-lg font-bold text-slate-900">
                        Manage Router
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Kelola koneksi dan kredensial perangkat MikroTik.
                    </p>
                </div>
            }
        >
            <Head title="Manage Router" />

            <div className="space-y-6">
                {/* Heading */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                            <RouterIcon size={21} />
                        </div>

                        <div>
                            <h2 className="text-base font-bold text-slate-900">
                                Router Devices
                            </h2>
                            <p className="text-xs text-slate-500">
                                Daftar perangkat MikroTik yang terdaftar.
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={handleCreate}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                    >
                        <Plus size={17} />
                        Add Router
                    </button>
                </div>

                {/* Statistics */}
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500">
                                    Total Router
                                </p>
                                <h3 className="mt-2 text-2xl font-bold text-slate-900">
                                    {routers.length}
                                </h3>
                            </div>

                            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                                <Server size={21} />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500">
                                    Router Terdaftar
                                </p>
                                <h3 className="mt-2 text-2xl font-bold text-slate-900">
                                    {routers.length}
                                </h3>
                            </div>

                            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                                <Wifi size={21} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Router Table */}
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    {/* Toolbar */}
                    <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center">
                        <div>
                            <h3 className="text-sm font-bold text-slate-900">
                                Router List
                            </h3>
                            <p className="mt-1 text-xs text-slate-500">
                                Informasi perangkat dan koneksi API.
                            </p>
                        </div>

                        <div className="relative w-full sm:max-w-xs">
                            <Search
                                size={17}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari router..."
                                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                            />
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-187.5 text-left">
                            <thead className="bg-slate-50">
                                <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    <th className="px-5 py-4">Router Name</th>
                                    <th className="px-5 py-4">Host</th>
                                    <th className="px-5 py-4">Username</th>
                                    <th className="px-5 py-4">Password</th>
                                    <th className="px-5 py-4">Port</th>
                                    <th className="px-5 py-4 text-right">
                                        Action
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">
                                {filteredRouters.length > 0 ? (
                                    filteredRouters.map((item) => (
                                        <tr
                                            key={item.id}
                                            className="transition hover:bg-slate-50/70"
                                        >
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                                                        <RouterIcon size={17} />
                                                    </div>

                                                    <span className="text-sm font-semibold text-slate-800">
                                                        {item.name}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-5 py-4 text-sm text-slate-600">
                                                {item.host}
                                            </td>

                                            <td className="px-5 py-4 text-sm text-slate-600">
                                                {item.username}
                                            </td>

                                            <td className="px-5 py-4 text-sm text-slate-400">
                                                ••••••••
                                            </td>

                                            <td className="px-5 py-4">
                                                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                                                    {item.port}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex justify-end gap-1">
                                                    <button
                                                        type="button"
                                                        title="Edit router"
                                                        onClick={() =>
                                                            handleEdit(item)
                                                        }
                                                        className="rounded-lg p-2 text-slate-400 transition hover:bg-emerald-50 hover:text-emerald-600"
                                                    >
                                                        <Pencil size={16} />
                                                    </button>

                                                    <button
                                                        type="button"
                                                        title="Delete router"
                                                        onClick={() =>
                                                            handleDelete(
                                                                item.id,
                                                            )
                                                        }
                                                        className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="px-5 py-16 text-center"
                                        >
                                            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                                                <RouterIcon size={23} />
                                            </div>

                                            <h4 className="mt-4 text-sm font-semibold text-slate-800">
                                                {search
                                                    ? "Router tidak ditemukan"
                                                    : "Belum ada router"}
                                            </h4>

                                            <p className="mt-1 text-xs text-slate-500">
                                                {search
                                                    ? "Coba gunakan kata kunci lainnya."
                                                    : "Tambahkan perangkat MikroTik untuk memulai."}
                                            </p>

                                            {!search && (
                                                <button
                                                    type="button"
                                                    onClick={handleCreate}
                                                    className="mt-4 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
                                                >
                                                    + Tambah Router
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Footer */}
                    <div className="border-t border-slate-100 px-5 py-4">
                        <p className="text-xs text-slate-500">
                            Menampilkan{" "}
                            <span className="font-semibold text-slate-700">
                                {filteredRouters.length}
                            </span>{" "}
                            dari{" "}
                            <span className="font-semibold text-slate-700">
                                {routers.length}
                            </span>{" "}
                            router
                        </p>
                    </div>
                </div>
            </div>

            {/* Add / Edit Dialog */}
            <AlertDialog
                open={open}
                onOpenChange={(value) => {
                    if (!value) handleClose();
                    else setOpen(true);
                }}
            >
                <AlertDialogContent className="max-h-[90vh] max-w-lg overflow-y-auto rounded-2xl border-slate-200 bg-white p-0">
                    <form onSubmit={handleSubmit}>
                        <AlertDialogHeader className="border-b border-slate-100 px-6 py-5 text-left">
                            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                                <RouterIcon size={20} />
                            </div>

                            <AlertDialogTitle className="text-lg font-bold text-slate-900">
                                {editingRouter
                                    ? "Edit Router"
                                    : "Add New Router"}
                            </AlertDialogTitle>

                            <AlertDialogDescription className="text-sm text-slate-500">
                                {editingRouter
                                    ? "Perbarui informasi koneksi perangkat MikroTik."
                                    : "Masukkan informasi koneksi perangkat MikroTik."}
                            </AlertDialogDescription>
                        </AlertDialogHeader>

                        <div className="space-y-4 px-6 py-5">
                            {/* Name */}
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-slate-700">
                                    Router Name
                                </label>

                                <input
                                    value={data.name}
                                    onChange={(e) =>
                                        setData("name", e.target.value)
                                    }
                                    placeholder="Contoh: Main Router"
                                    className={inputClass("name")}
                                />

                                {errors.name && (
                                    <p className="text-xs text-red-500">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            {/* Host */}
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-slate-700">
                                    Host / IP Address
                                </label>

                                <input
                                    value={data.host}
                                    onChange={(e) =>
                                        setData("host", e.target.value)
                                    }
                                    placeholder="192.168.88.1"
                                    className={inputClass("host")}
                                />

                                {errors.host && (
                                    <p className="text-xs text-red-500">
                                        {errors.host}
                                    </p>
                                )}
                            </div>

                            {/* Username */}
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-slate-700">
                                    API Username
                                </label>

                                <input
                                    value={data.username}
                                    onChange={(e) =>
                                        setData("username", e.target.value)
                                    }
                                    placeholder="admin"
                                    autoComplete="off"
                                    className={inputClass("username")}
                                />

                                {errors.username && (
                                    <p className="text-xs text-red-500">
                                        {errors.username}
                                    </p>
                                )}
                            </div>

                            {/* Password */}
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-slate-700">
                                    API Password
                                </label>

                                <div className="relative">
                                    <input
                                        type={
                                            showPassword ? "text" : "password"
                                        }
                                        value={data.password}
                                        onChange={(e) =>
                                            setData("password", e.target.value)
                                        }
                                        placeholder={
                                            editingRouter
                                                ? "Kosongkan jika tidak diubah"
                                                : "Masukkan password API"
                                        }
                                        autoComplete="new-password"
                                        className={`${inputClass("password")} pr-11`}
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={17} />
                                        ) : (
                                            <Eye size={17} />
                                        )}
                                    </button>
                                </div>

                                {errors.password && (
                                    <p className="text-xs text-red-500">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            {/* Port */}
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-slate-700">
                                    API Port
                                </label>

                                <input
                                    type="number"
                                    min="1"
                                    max="65535"
                                    value={data.port}
                                    onChange={(e) =>
                                        setData("port", e.target.value)
                                    }
                                    placeholder="8728"
                                    className={inputClass("port")}
                                />

                                {errors.port && (
                                    <p className="text-xs text-red-500">
                                        {errors.port}
                                    </p>
                                )}

                                <p className="text-[11px] text-slate-400">
                                    Default API port: 8728. API-SSL biasanya
                                    menggunakan 8729.
                                </p>
                            </div>
                        </div>

                        <AlertDialogFooter className="border-t border-slate-100 px-6 py-4 sm:justify-end">
                            <AlertDialogCancel
                                type="button"
                                disabled={processing}
                                onClick={handleClose}
                                className="rounded-xl"
                            >
                                Cancel
                            </AlertDialogCancel>

                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {processing && (
                                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                )}

                                {processing
                                    ? "Saving..."
                                    : editingRouter
                                      ? "Update Router"
                                      : "Save Router"}
                            </button>
                        </AlertDialogFooter>
                    </form>
                </AlertDialogContent>
            </AlertDialog>
        </AuthenticatedLayout>
    );
}
