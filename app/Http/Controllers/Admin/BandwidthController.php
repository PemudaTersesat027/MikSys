<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\MikrotikService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class BandwidthController extends Controller
{
    public function index(Request $request): Response
    {
        return Inertia::render('Admin/BandwidthPage', [
            'routers' => $request->user()->routers()
                ->orderBy('name')
                ->get(['id', 'name']),
        ]);
    }

    public function data(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'router_id' => ['required', 'integer'],
            'interface' => ['nullable', 'string', 'max:255'],
        ]);

        $router = $request->user()->routers()->findOrFail($validated['router_id']);

        try {
            $mikrotik = new MikrotikService($router);
            $interfaces = collect($mikrotik->GetInterfaces())
                ->reject(fn (array $interface): bool => $interface['type'] === 'loopback')
                ->values();

            $selectedInterface = isset($validated['interface'])
                ? $interfaces->firstWhere('name', $validated['interface'])
                : null;

            if (isset($validated['interface']) && $selectedInterface === null) {
                return response()->json([
                    'message' => 'Interface yang dipilih tidak tersedia di router ini.',
                ], 422);
            }

            $selectedInterface ??= $interfaces->first(
                fn (array $interface): bool => $interface['running'] && ! $interface['disabled']
            );
            $selectedInterface ??= $interfaces->first(
                fn (array $interface): bool => ! $interface['disabled']
            );

            $traffic = $selectedInterface
                ? $mikrotik->GetInterfaceTraffic($selectedInterface['name'])
                : null;

            return response()->json([
                'interfaces' => $interfaces,
                'selected_interface' => $selectedInterface['name'] ?? null,
                'traffic' => $traffic,
                'sampled_at' => now()->toIso8601String(),
            ]);
        } catch (Throwable $exception) {
            report($exception);

            return response()->json([
                'message' => 'Tidak dapat membaca trafik dari router. Periksa koneksi dan izin API MikroTik.',
            ], 503);
        }
    }
}
