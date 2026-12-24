<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Controllers\Mikrotik\MikrotikController;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(MikrotikController $mikrotik)
    {
        $resource = $mikrotik->GetSystemResource();
        $health = $mikrotik->GetSystemHealth();

        return Inertia::render('Dashboard', [
            'resource' => $resource,
            'health' => $health,
        ]);
    }
}
