<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Controllers\Mikrotik\MikrotikController;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request, MikrotikController $mikrotik): RedirectResponse|Response
    {
        $router = $request->user()->routers()->first();

        if (! $router) {
            return redirect()
                ->route('admin.router.index')
                ->with('warning', 'Tambahkan router MikroTik terlebih dahulu.');
        }

        try {
            $resource = $mikrotik->GetSystemResource($router);
            $health = $mikrotik->GetSystemHealth($router);
        } catch (\Throwable $exception) {
            report($exception);

            $resource = [];
            $health = [];

            return Inertia::render('Dashboard', [
                'resource' => $resource,
                'health' => $health,
                'connectionError' => 'Router MikroTik tidak dapat dihubungi. Periksa host, port API, username, password, dan akses port 8728.',
            ]);
        }

        return Inertia::render('Dashboard', [
            'resource' => $resource,
            'health' => $health,
            'connectionError' => null,
        ]);
    }
}
