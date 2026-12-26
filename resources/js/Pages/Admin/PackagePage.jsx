import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { Plus } from "lucide-react";

export default function PackagePage({ packages = [] }) {
    return (
        <AuthenticatedLayout>
            <Head title="Package Manager" />

            <div className="space-y-5 p-4 md:p-6">
                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="text-xl font-semibold tracking-tight text-slate-900">
                                Package Profile
                            </h1>

                            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                                {packages.length} Profile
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
            </div>
        </AuthenticatedLayout>
    );
}
