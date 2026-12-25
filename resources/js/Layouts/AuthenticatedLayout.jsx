import { useState, useEffect, useRef } from "react";
import { Link, router, usePage } from "@inertiajs/react";
import {
    LayoutDashboard,
    Router,
    Users,
    Package,
    Wifi,
    Ticket,
    Receipt,
    CreditCard,
    BarChart3,
    Settings,
    Menu,
    X,
    Search,
    Bell,
    ChevronDown,
    LogOut,
    UserRound,
    CircleHelp,
    Activity,
    Gauge,
} from "lucide-react";

import logo from "@/Assets/logo.png";

const navigation = [
    {
        title: "OVERVIEW",
        items: [
            {
                label: "Dashboard",
                icon: LayoutDashboard,
                route: "dashboard",
                available: true,
            },
        ],
    },
    {
        title: "NETWORK",
        items: [
            {
                label: "Routers",
                icon: Router,
                route: "admin.router.index",
                available: true,
            },
            { label: "Bandwidth", icon: Gauge },
        ],
    },
    {
        title: "PPPOE MANAGEMENT",
        items: [
            { label: "PPPoE Users", icon: Users },
            { label: "Customers", icon: Users },
            { label: "Packages", icon: Package },
        ],
    },
    {
        title: "HOTSPOT MANAGEMENT",
        items: [
            {
                label: "Hotspot Users",
                icon: Wifi,
                route: "admin.hotspot.user.index",
                available: true,
            },
            {
                label: "Vouchers",
                icon: Ticket,
                route: "admin.hotspot.profile.index",
                available: true,
            },
        ],
    },
    {
        title: "TRANSACTIONS",
        items: [
            { label: "Invoices", icon: Receipt },
            { label: "Payments", icon: CreditCard },
            { label: "Reports", icon: BarChart3 },
        ],
    },
];

export default function AuthenticatedLayout({ header, children }) {
    const { auth } = usePage().props;
    const user = auth?.user;

    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    const profileRef = useRef(null);

    const initials =
        user?.name
            ?.split(" ")
            .map((word) => word[0])
            .slice(0, 2)
            .join("")
            .toUpperCase() || "U";

    const isActive = (routeName) => {
        if (!routeName || typeof route !== "function") return false;

        return route().current(routeName) || route().current(`${routeName}.*`);
    };

    useEffect(() => {
        function handleClickOutside(event) {
            if (
                profileRef.current &&
                !profileRef.current.contains(event.target)
            ) {
                setProfileOpen(false);
            }
        }

        function handleEscape(event) {
            if (event.key === "Escape") {
                setProfileOpen(false);
                setSidebarOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, []);

    const logout = () => {
        if (typeof route === "function") {
            router.post(route("logout"));
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800">
            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
                    fixed inset-y-0 left-0 z-50
                    flex w-64 flex-col
                    border-r border-slate-200 bg-white
                    transition-transform duration-300
                    lg:translate-x-0
                    ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
                `}
            >
                {/* Logo */}
                <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
                    <Link
                        href={route("dashboard")}
                        className="flex items-center gap-3"
                    >
                        <img
                            src={logo}
                            alt="MikSys"
                            className="size-48 shrink-0 object-contain"
                        />
                    </Link>

                    <button
                        type="button"
                        onClick={() => setSidebarOpen(false)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 lg:hidden"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-6">
                    {navigation.map((group) => (
                        <div key={group.title}>
                            <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.16em] text-slate-400">
                                {group.title}
                            </p>

                            <div className="space-y-1">
                                {group.items.map((item) => {
                                    const Icon = item.icon;
                                    const active = isActive(item.route);

                                    const className = `
                                        group flex items-center gap-3
                                        rounded-xl px-3 py-2.5
                                        text-sm font-medium transition-all
                                        ${
                                            active
                                                ? "bg-emerald-50 text-emerald-700"
                                                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                                        }
                                    `;

                                    if (item.available) {
                                        return (
                                            <Link
                                                key={item.label}
                                                href={route(item.route)}
                                                onClick={() =>
                                                    setSidebarOpen(false)
                                                }
                                                className={className}
                                            >
                                                <Icon size={18} />
                                                <span>{item.label}</span>

                                                {active && (
                                                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                                )}
                                            </Link>
                                        );
                                    }

                                    return (
                                        <div
                                            key={item.label}
                                            className="flex cursor-not-allowed items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-400"
                                        >
                                            <Icon size={18} />
                                            <span>{item.label}</span>

                                            <span className="ml-auto rounded-md bg-slate-100 px-1.5 py-0.5 text-[9px] font-semibold text-slate-400">
                                                SOON
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </nav>

                {/* Sidebar Footer */}
                <div className="border-t border-slate-100 p-4">
                    <div className="rounded-xl bg-slate-50 p-3">
                        <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                                <CircleHelp size={16} />
                            </div>

                            <div>
                                <p className="text-xs font-semibold text-slate-700">
                                    Need help?
                                </p>
                                <p className="text-[10px] text-slate-400">
                                    MikSys Documentation
                                </p>
                            </div>
                        </div>
                    </div>

                    <p className="mt-4 text-center text-[10px] text-slate-400">
                        MikSys v1.0.0
                    </p>
                </div>
            </aside>

            {/* Main Content */}
            <div className="min-h-screen lg:pl-64">
                {/* Topbar */}
                <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
                    <div className="flex items-center gap-4">
                        <button
                            type="button"
                            onClick={() => setSidebarOpen(true)}
                            className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
                        >
                            <Menu size={21} />
                        </button>

                        <div>
                            <p className="text-xs text-slate-400">
                                Workspace / MikSys
                            </p>

                            <h2 className="text-sm font-bold text-slate-900">
                                Dashboard
                            </h2>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-4">
                        <div className="mx-1 hidden h-8 w-px bg-slate-200 sm:block" />

                        {/* Profile Dropdown */}
                        <div className="relative" ref={profileRef}>
                            <button
                                type="button"
                                onClick={() =>
                                    setProfileOpen((value) => !value)
                                }
                                aria-expanded={profileOpen}
                                className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-50 sm:gap-3"
                            >
                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-xs font-bold text-emerald-700">
                                    {initials}
                                </div>

                                <div className="hidden text-left sm:block">
                                    <p className="text-xs font-semibold text-slate-800">
                                        {user?.name || "User"}
                                    </p>
                                    <p className="text-[10px] text-slate-400">
                                        {user?.email || "Account"}
                                    </p>
                                </div>

                                <ChevronDown
                                    size={15}
                                    className={`hidden text-slate-400 transition sm:block ${
                                        profileOpen ? "rotate-180" : ""
                                    }`}
                                />
                            </button>

                            {profileOpen && (
                                <div className="absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10">
                                    <div className="border-b border-slate-100 px-3 py-3">
                                        <p className="truncate text-sm font-semibold text-slate-800">
                                            {user?.name || "User"}
                                        </p>
                                        <p className="truncate text-xs text-slate-400">
                                            {user?.email || ""}
                                        </p>
                                    </div>

                                    <div className="space-y-1 pt-2">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setProfileOpen(false);
                                                if (
                                                    route().has("profile.edit")
                                                ) {
                                                    router.visit(
                                                        route("profile.edit"),
                                                    );
                                                }
                                            }}
                                            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-600 transition hover:bg-slate-50"
                                        >
                                            <UserRound size={17} />
                                            My Profile
                                        </button>

                                        <button
                                            type="button"
                                            onClick={logout}
                                            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-red-600 transition hover:bg-red-50"
                                        >
                                            <LogOut size={17} />
                                            Logout
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Page Header */}
                {header && (
                    <div className="border-b border-slate-200 bg-white px-4 py-5 sm:px-6 lg:px-8">
                        {header}
                    </div>
                )}

                {/* Page Content */}
                <main>{children}</main>
            </div>
        </div>
    );
}
