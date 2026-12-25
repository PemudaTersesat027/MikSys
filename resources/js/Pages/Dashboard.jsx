import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import { useEffect } from "react";
import {
    Cpu,
    MemoryStick,
    Thermometer,
    Clock,
    Server,
    Activity,
    HardDrive,
    RefreshCw,
} from "lucide-react";

const formatMemory = (bytes = 0) =>
    `${(Number(bytes) / 1024 / 1024).toFixed(0)} MB`;

function Metric({ label, value, icon: Icon }) {
    return (
        <div className="flex items-center gap-3">
            <div className="rounded-lg bg-slate-50 p-2 text-slate-500">
                <Icon size={17} />
            </div>
            <div className="min-w-0">
                <p className="text-xs text-slate-500">{label}</p>
                <p className="truncate text-sm font-semibold text-slate-900">
                    {value}
                </p>
            </div>
        </div>
    );
}

function Section({ title, icon: Icon, children, className = "" }) {
    return (
        <section className={`rounded-xl border border-slate-200 bg-white p-5 ${className}`}>
            <div className="mb-5 flex items-center gap-2">
                <Icon size={18} className="text-emerald-600" />
                <h2 className="font-semibold text-slate-900">{title}</h2>
            </div>
            {children}
        </section>
    );
}

export default function Dashboard({ resource = {}, health = {}, connectionError = null }) {
    const totalMemory = Number(resource.total_memory ?? 0);
    const freeMemory = Number(resource.free_memory ?? 0);
    const usedMemory = Math.max(totalMemory - freeMemory, 0);

    const memoryPercentage = totalMemory
        ? Math.min((usedMemory / totalMemory) * 100, 100)
        : 0;

    useEffect(() => {
        const interval = setInterval(() => {
            router.reload({
                only: ["resource", "health"],
                preserveState: true,
                preserveScroll: true,
            });
        }, 30000);

        return () => clearInterval(interval);
    }, []);

    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />

            <div className="space-y-5 p-4 md:p-6">
                {connectionError && (
                    <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {connectionError}
                    </div>
                )}
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-semibold text-slate-900">
                            Dashboard
                        </h1>
                        <p className="mt-1 text-sm text-slate-500">
                            MikroTik system monitoring
                        </p>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-emerald-600">
                        <span className="relative flex size-2">
                            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                        </span>
                        Live monitoring
                    </div>
                </div>

                {/* System Overview */}
                <Section title="System Overview" icon={Activity}>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4">
                        <Metric
                            label="CPU Load"
                            value={`${resource.cpu_load ?? 0}%`}
                            icon={Cpu}
                        />
                        <Metric
                            label="CPU Frequency"
                            value={`${resource.cpu_freq ?? 0} MHz`}
                            icon={Activity}
                        />
                        <Metric
                            label="CPU Temperature"
                            value={`${health.temp ?? "-"} °C`}
                            icon={Thermometer}
                        />
                        <Metric
                            label="Uptime"
                            value={resource.uptime ?? "-"}
                            icon={Clock}
                        />
                    </div>
                </Section>

                <div className="grid gap-5 lg:grid-cols-2">
                    {/* Memory */}
                    <Section title="Memory Usage" icon={MemoryStick}>
                        <div className="flex items-end justify-between">
                            <div>
                                <p className="text-3xl font-semibold text-slate-900">
                                    {memoryPercentage.toFixed(1)}%
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                    Memory utilization
                                </p>
                            </div>

                            <p className="text-sm font-medium text-slate-700">
                                {formatMemory(usedMemory)} / {formatMemory(totalMemory)}
                            </p>
                        </div>

                        <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-slate-100">
                            <div
                                className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                                style={{ width: `${memoryPercentage}%` }}
                            />
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-xs text-slate-500">Used</p>
                                <p className="mt-1 text-sm font-semibold text-slate-900">
                                    {formatMemory(usedMemory)}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500">Free</p>
                                <p className="mt-1 text-sm font-semibold text-slate-900">
                                    {formatMemory(freeMemory)}
                                </p>
                            </div>
                        </div>
                    </Section>

                    {/* System Information */}
                    <Section title="System Information" icon={Server}>
                        <div className="grid grid-cols-2 gap-x-5 gap-y-5">
                            <Metric
                                label="Board"
                                value={resource.board_name ?? "-"}
                                icon={HardDrive}
                            />
                            <Metric
                                label="RouterOS Version"
                                value={resource.version ?? "-"}
                                icon={Server}
                            />
                            <Metric
                                label="CPU Count"
                                value={resource.cpu_count ?? "-"}
                                icon={Cpu}
                            />
                            <Metric
                                label="Architecture"
                                value={resource.architecture ?? "-"}
                                icon={Activity}
                            />
                        </div>
                    </Section>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
