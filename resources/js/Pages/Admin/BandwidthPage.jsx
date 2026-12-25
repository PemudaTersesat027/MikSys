import { useEffect, useMemo, useState } from "react";
import { Head, Link } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import {
    Activity,
    ArrowDownToLine,
    ArrowUpFromLine,
    ChartNoAxesCombined,
    CircleAlert,
    Clock3,
    Radio,
    RefreshCw,
    Router as RouterIcon,
    Wifi,
} from "lucide-react";

const POLL_INTERVAL = 3000;
const SAMPLE_LIMIT = 300;
const TIME_RANGES = {
    "1m": { label: "1 menit", duration: 60_000 },
    "5m": { label: "5 menit", duration: 5 * 60_000 },
    "15m": { label: "15 menit", duration: 15 * 60_000 },
};

function formatRate(bitsPerSecond = 0) {
    const rate = Number(bitsPerSecond);

    if (rate >= 1_000_000_000) {
        return `${(rate / 1_000_000_000).toFixed(2)} Gbps`;
    }

    if (rate >= 1_000_000) {
        return `${(rate / 1_000_000).toFixed(2)} Mbps`;
    }

    if (rate >= 1_000) {
        return `${(rate / 1_000).toFixed(1)} Kbps`;
    }

    return `${rate.toFixed(0)} bps`;
}

function MetricCard({ label, value, detail, icon: Icon, tone }) {
    const tones = {
        blue: "bg-blue-50 text-blue-600",
        emerald: "bg-emerald-50 text-emerald-600",
        slate: "bg-slate-100 text-slate-600",
    };

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm text-slate-500">{label}</p>
                    <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                        {value}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{detail}</p>
                </div>
                <div className={`rounded-xl p-3 ${tones[tone]}`}>
                    <Icon size={20} />
                </div>
            </div>
        </section>
    );
}

function TrafficChart({ samples }) {
    const maximum = Math.max(
        1,
        ...samples.flatMap((sample) => [sample.rx, sample.tx]),
    );
    const points = (key) =>
        samples.map((sample, index) => {
            const x = samples.length === 1 ? 500 : (index / (samples.length - 1)) * 1000;
            const y = 206 - (sample[key] / maximum) * 176;

            return { x, y };
        });
    const linePath = (key) =>
        points(key)
            .map(({ x, y }, index) => `${index === 0 ? "M" : "L"} ${x} ${y}`)
            .join(" ");
    const areaPath = (key) => {
        const values = points(key);

        if (values.length === 0) return "";

        return `${linePath(key)} L ${values.at(-1).x} 216 L ${values[0].x} 216 Z`;
    };

    return (
        <div className="relative h-64 w-full">
            <svg
                viewBox="0 0 1000 230"
                preserveAspectRatio="none"
                className="h-full w-full overflow-visible"
                role="img"
                aria-label="Grafik trafik download dan upload"
            >
                <defs>
                    <linearGradient id="rx-fill" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.18" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="tx-fill" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.16" />
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                    </linearGradient>
                </defs>

                {[30, 74, 118, 162, 206].map((y) => (
                    <line
                        key={y}
                        x1="0"
                        x2="1000"
                        y1={y}
                        y2={y}
                        stroke="#e2e8f0"
                        strokeDasharray="4 7"
                    />
                ))}

                {samples.length > 0 && (
                    <>
                        <path d={areaPath("rx")} fill="url(#rx-fill)" />
                        <path d={areaPath("tx")} fill="url(#tx-fill)" />
                        <path
                            d={linePath("rx")}
                            fill="none"
                            stroke="#3b82f6"
                            strokeWidth="3"
                            vectorEffect="non-scaling-stroke"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d={linePath("tx")}
                            fill="none"
                            stroke="#10b981"
                            strokeWidth="3"
                            vectorEffect="non-scaling-stroke"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </>
                )}
            </svg>

            {samples.length === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center">
                    <div className="rounded-xl bg-slate-100 p-3 text-slate-400">
                        <ChartNoAxesCombined size={22} />
                    </div>
                    <p className="text-sm font-medium text-slate-600">
                        Menunggu sampel trafik
                    </p>
                    <p className="text-xs text-slate-400">
                        Grafik akan terisi setelah data pertama diterima.
                    </p>
                </div>
            )}
        </div>
    );
}

export default function BandwidthPage({ routers = [] }) {
    const [selectedRouterId, setSelectedRouterId] = useState(
        routers.length > 0 ? String(routers[0].id) : "",
    );
    const [interfaces, setInterfaces] = useState([]);
    const [selectedInterface, setSelectedInterface] = useState("");
    const [traffic, setTraffic] = useState(null);
    const [samples, setSamples] = useState([]);
    const [timeRange, setTimeRange] = useState("5m");
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(routers.length > 0);
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        if (!selectedRouterId) {
            setLoading(false);
            return undefined;
        }

        let active = true;
        let timeout;

        const poll = async () => {
            try {
                const params = new URLSearchParams({
                    router_id: selectedRouterId,
                });

                if (selectedInterface) {
                    params.set("interface", selectedInterface);
                }

                const response = await fetch(
                    `${route("admin.bandwidth.data")}?${params.toString()}`,
                    {
                        headers: {
                            Accept: "application/json",
                            "X-Requested-With": "XMLHttpRequest",
                        },
                    },
                );
                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.message || "Gagal mengambil data trafik.");
                }

                if (!active) return;

                setInterfaces(result.interfaces ?? []);
                setSelectedInterface((current) =>
                    result.selected_interface && !current
                        ? result.selected_interface
                        : current,
                );
                setTraffic(result.traffic ?? null);
                setError(null);
            } catch (pollError) {
                if (active) {
                    setError(
                        pollError instanceof Error
                            ? pollError.message
                            : "Gagal mengambil data trafik.",
                    );
                }
            } finally {
                if (active) {
                    setLoading(false);
                    timeout = window.setTimeout(poll, POLL_INTERVAL);
                }
            }
        };

        setLoading(true);
        poll();

        return () => {
            active = false;
            window.clearTimeout(timeout);
        };
    }, [selectedRouterId, selectedInterface, refreshKey]);

    useEffect(() => {
        if (!traffic) return;

        setSamples((current) =>
            [
                ...current,
                {
                    time: Date.now(),
                    rx: Number(traffic.rx_bps ?? 0),
                    tx: Number(traffic.tx_bps ?? 0),
                },
            ].slice(-SAMPLE_LIMIT),
        );
    }, [traffic]);

    const visibleSamples = useMemo(() => {
        const cutoff = Date.now() - TIME_RANGES[timeRange].duration;

        return samples.filter((sample) => sample.time >= cutoff);
    }, [samples, timeRange]);
    const peakRx = Math.max(
        0,
        ...visibleSamples.map((sample) => sample.rx),
    );
    const peakTx = Math.max(
        0,
        ...visibleSamples.map((sample) => sample.tx),
    );
    const statusLabel = loading
        ? "Menghubungkan"
        : error
          ? "Gangguan koneksi"
          : traffic
            ? "Live"
            : "Tidak ada data";
    const statusClass = error
        ? "border-red-100 bg-red-50 text-red-700"
        : traffic
          ? "border-emerald-100 bg-emerald-50 text-emerald-700"
          : "border-slate-200 bg-slate-50 text-slate-600";
    const statusDotClass = error
        ? "bg-red-500"
        : traffic
          ? "bg-emerald-500"
          : "bg-slate-400";

    const handleRouterChange = (event) => {
        setSelectedRouterId(event.target.value);
        setSelectedInterface("");
        setInterfaces([]);
        setTraffic(null);
        setSamples([]);
        setError(null);
    };

    const handleInterfaceChange = (event) => {
        setSelectedInterface(event.target.value);
        setTraffic(null);
        setSamples([]);
        setError(null);
    };

    if (routers.length === 0) {
        return (
            <AuthenticatedLayout
                header={
                    <div>
                        <h1 className="text-lg font-bold text-slate-900">
                            Bandwidth Monitoring
                        </h1>
                        <p className="mt-1 text-sm text-slate-500">
                            Pantau penggunaan trafik interface MikroTik.
                        </p>
                    </div>
                }
            >
                <Head title="Bandwidth" />

                <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
                    <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                        <RouterIcon size={25} />
                    </div>
                    <h2 className="mt-4 text-base font-bold text-slate-900">
                        Belum ada router terdaftar
                    </h2>
                    <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
                        Tambahkan koneksi MikroTik terlebih dahulu untuk mulai
                        melihat trafik bandwidth.
                    </p>
                    <Link
                        href={route("admin.router.index")}
                        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                    >
                        <RouterIcon size={16} />
                        Kelola Router
                    </Link>
                </div>
            </AuthenticatedLayout>
        );
    }

    return (
        <AuthenticatedLayout
            header={
                <div>
                    <h1 className="text-lg font-bold text-slate-900">
                        Bandwidth Monitoring
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Pantau trafik masuk dan keluar secara langsung.
                    </p>
                </div>
            }
        >
            <Head title="Bandwidth" />

            <div className="space-y-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                        <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                            <Activity size={21} />
                        </div>
                        <div>
                            <h2 className="text-base font-bold text-slate-900">
                                Live Traffic
                            </h2>
                            <p className="text-xs text-slate-500">
                                Data diperbarui otomatis setiap 3 detik.
                            </p>
                        </div>
                    </div>

                    <div className={`flex items-center gap-2 self-start rounded-full border px-3 py-1.5 text-xs font-semibold sm:self-auto ${statusClass}`}>
                        <span className={`size-2 rounded-full ${statusDotClass}`} />
                        {statusLabel}
                    </div>
                </div>

                <section className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-2 sm:p-5">
                    <label className="space-y-1.5">
                        <span className="text-xs font-semibold text-slate-600">
                            Router
                        </span>
                        <span className="relative block">
                            <RouterIcon
                                size={16}
                                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />
                            <select
                                value={selectedRouterId}
                                onChange={handleRouterChange}
                                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                            >
                                {routers.map((routerItem) => (
                                    <option key={routerItem.id} value={routerItem.id}>
                                        {routerItem.name}
                                    </option>
                                ))}
                            </select>
                        </span>
                    </label>

                    <label className="space-y-1.5">
                        <span className="text-xs font-semibold text-slate-600">
                            Interface
                        </span>
                        <span className="relative block">
                            <Wifi
                                size={16}
                                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />
                            <select
                                value={selectedInterface}
                                onChange={handleInterfaceChange}
                                disabled={interfaces.length === 0}
                                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                            >
                                {interfaces.length === 0 ? (
                                    <option value="">
                                        {loading
                                            ? "Memuat interface..."
                                            : "Tidak ada interface"}
                                    </option>
                                ) : (
                                    interfaces.map((interfaceItem) => (
                                        <option
                                            key={interfaceItem.name}
                                            value={interfaceItem.name}
                                        >
                                            {interfaceItem.name} ·{" "}
                                            {interfaceItem.running
                                                ? "Online"
                                                : "Offline"}
                                        </option>
                                    ))
                                )}
                            </select>
                        </span>
                    </label>
                </section>

                {error && (
                    <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        <CircleAlert size={18} className="mt-0.5 shrink-0" />
                        <div>
                            <p className="font-semibold">
                                Data bandwidth tidak dapat diperbarui
                            </p>
                            <p className="mt-0.5 text-red-600">{error}</p>
                        </div>
                    </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <MetricCard
                        label="Download"
                        value={traffic ? formatRate(traffic.rx_bps) : "—"}
                        detail="Trafik masuk · RX"
                        icon={ArrowDownToLine}
                        tone="blue"
                    />
                    <MetricCard
                        label="Upload"
                        value={traffic ? formatRate(traffic.tx_bps) : "—"}
                        detail="Trafik keluar · TX"
                        icon={ArrowUpFromLine}
                        tone="emerald"
                    />
                    <MetricCard
                        label="Puncak Download"
                        value={formatRate(peakRx)}
                        detail={`Rentang ${TIME_RANGES[timeRange].label}`}
                        icon={ChartNoAxesCombined}
                        tone="blue"
                    />
                    <MetricCard
                        label="Puncak Upload"
                        value={formatRate(peakTx)}
                        detail={`Rentang ${TIME_RANGES[timeRange].label}`}
                        icon={Activity}
                        tone="emerald"
                    />
                </div>

                <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                            <div className="flex items-center gap-2">
                                <h3 className="text-sm font-bold text-slate-900">
                                    Traffic History
                                </h3>
                                {selectedInterface && (
                                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                                        {selectedInterface}
                                    </span>
                                )}
                            </div>
                            <p className="mt-1 text-xs text-slate-500">
                                Download dan upload berdasarkan sampel live sesi ini.
                            </p>
                        </div>

                        <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
                            {Object.entries(TIME_RANGES).map(([key, range]) => (
                                <button
                                    key={key}
                                    type="button"
                                    onClick={() => setTimeRange(key)}
                                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                                        timeRange === key
                                            ? "bg-white text-emerald-700 shadow-sm"
                                            : "text-slate-500 hover:text-slate-800"
                                    }`}
                                >
                                    {range.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                        <div className="flex items-center gap-2 text-slate-600">
                            <span className="size-2 rounded-full bg-blue-500" />
                            Download
                        </div>
                        <div className="flex items-center gap-2 text-slate-600">
                            <span className="size-2 rounded-full bg-emerald-500" />
                            Upload
                        </div>
                        <div className="ml-auto flex items-center gap-1.5 text-slate-400">
                            <Clock3 size={13} />
                            Sesi ini
                        </div>
                    </div>

                    <div className="mt-3">
                        <TrafficChart samples={visibleSamples} />
                    </div>

                    <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                        <span>
                            {visibleSamples.length > 0
                                ? new Date(visibleSamples[0].time).toLocaleTimeString()
                                : "—"}
                        </span>
                        <span>
                            {visibleSamples.length > 0
                                ? new Date(
                                      visibleSamples.at(-1).time,
                                  ).toLocaleTimeString()
                                : "—"}
                        </span>
                    </div>
                </section>

                <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-500 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-2">
                        <Radio size={15} className="text-emerald-600" />
                        <span>
                            Kecepatan diambil langsung dari API MikroTik; grafik
                            hanya tersimpan selama halaman ini terbuka.
                        </span>
                    </div>
                    <button
                        type="button"
                        onClick={() => setRefreshKey((current) => current + 1)}
                        disabled={loading}
                        className="inline-flex items-center gap-2 self-start rounded-lg px-2.5 py-1.5 font-semibold text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 sm:self-auto"
                    >
                        <RefreshCw
                            size={14}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
