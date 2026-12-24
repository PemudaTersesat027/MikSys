import ApplicationLogo from "@/Components/ApplicationLogo";
import { Link } from "@inertiajs/react";
import logo from "@/Assets/logo.png";

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-gray-100 pt-6 sm:justify-center sm:pt-0">
            <div className="w-full max-w-lg px-8 py-4 bg-white grid rounded-xl shadow-teal-400 shadow-xl">
                <div className="w-full flex flex-col justify-center items-center gap-2">
                    <img src={logo} alt="logo" className="w-64" />
                    <h1 className="text-xl font-semibold block">Mikrotik Management System</h1>
                </div>

                <div className="mt-6">
                    {children}
                </div>
            </div>
        </div>
    );
}
