import { Button } from "@/Components/ui/button";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { Wifi, Users, Network, MoreHorizontal } from "lucide-react";

export default function HotspotProfilePage({ profiles = [] }) {
    return (
        <AuthenticatedLayout>
            <Head title="Hotspot Profile" />

            <div className="space-y-5 p-4 md:p-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-semibold text-slate-900">
                            Hotspot Profile
                        </h1>
                        <p className="mt-1 text-sm text-slate-500">
                            Hotspot Profile Manager
                        </p>
                    </div>

                    <Button className="px -4 py-2 text-md font-semibold bg-green-600 hover:bg-green-900 cursor-pointer hover:scale-110">
                        Add Profile
                    </Button>
                </div>

                {/* Profile Cards */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {profiles.map((profile, index) => (
                        <div
                            key={profile.name ?? index}
                            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-emerald-200 hover:shadow-md hover:scale-105"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
                                        <Wifi size={20} />
                                    </div>

                                    <div>
                                        <h3 className="font-semibold text-slate-800">
                                            {profile.name}
                                        </h3>
                                        <p className="text-xs text-slate-400">
                                            Hotspot Profile
                                        </p>
                                    </div>
                                </div>

                                <button className="rounded-lg p-2 text-slate-400 hover:bg-slate-100">
                                    <MoreHorizontal size={18} />
                                </button>
                            </div>

                            {/* Information */}
                            <div className="mt-5 grid grid-cols-2 gap-3">
                                <div className="rounded-lg bg-slate-50 p-3">
                                    <div className="flex items-center gap-2 text-xs text-slate-500">
                                        <Users size={14} />
                                        Shared Users
                                    </div>
                                    <p className="mt-2 text-lg font-semibold text-slate-800">
                                        {profile["shared-user"] ?? "Unlimited"}
                                    </p>
                                </div>

                                <div className="rounded-lg bg-slate-50 p-3">
                                    <div className="flex items-center gap-2 text-xs text-slate-500">
                                        <Network size={14} />
                                        Address Pool
                                    </div>
                                    <p className="mt-2 truncate text-sm font-semibold text-slate-800">
                                        {profile["address-pool"] || "None"}
                                    </p>
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                                <span className="text-xs text-slate-400">
                                    Profile #{index + 1}
                                </span>

                                <Button>Generate Voucher</Button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {profiles.length === 0 && (
                    <div className="rounded-xl border border-dashed border-slate-300 py-12 text-center">
                        <Wifi className="mx-auto text-slate-300" size={32} />
                        <p className="mt-3 text-sm font-medium text-slate-600">
                            No hotspot profiles found
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                            Hotspot profiles will appear here.
                        </p>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
