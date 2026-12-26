<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Controllers\Mikrotik\MikrotikController;
use App\Models\Package;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PPPPackageController extends Controller
{
    public function index(MikrotikController $mikrotik)
    {
        return Inertia::render("Admin/PackagePage", [
            "profile" => $mikrotik->getPPPProfile(),
            "package" => Package::all(),
        ]);
    }
}
