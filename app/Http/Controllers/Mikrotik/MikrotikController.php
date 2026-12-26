<?php

namespace App\Http\Controllers\Mikrotik;

use App\Http\Controllers\Controller;
use App\Models\Router;
use App\Services\MikrotikService;

class MikrotikController extends Controller
{
    protected function service(): MikrotikService
    {
        return new MikrotikService(
            Router::firstOrFail()
        );
    }

    public function GetSystemResource(): array
    {
        $resource = $this->service()->GetSystemResource();

        return [
            'uptime' => $resource['uptime'] ?? null,
            'version' => $resource['version'] ?? null,
            'board_name' => $resource['board-name'] ?? null,
            'cpu_load' => (int) ($resource['cpu-load'] ?? 0),
            'cpu_count' => (int) ($resource['cpu-count'] ?? 0),
            'cpu_freq' => (int) ($resource['cpu-frequency'] ?? 0),
            'architecture' => $resource['architecture-name'] ?? 0,

            'total_memory' => (int) ($resource['total-memory'] ?? 0),
            'free_memory' => (int) ($resource['free-memory'] ?? 0),

            'used_memory' => (int) ($resource['total-memory'] ?? 0) -
                (int) ($resource['free-memory'] ?? 0),
        ];
    }

    public function GetSystemHealth(): array
    {
        $health = $this->service()->GetSystemHealth();

        return [
            'temp' => $health['value'] ?? null,
            'unit' => $health['type'] ?? 'C',
        ];
    }

    public function GetHotspotProfile(): array
    {
        return $this->service()->GetHotspotsProfile();

    }

    public function GetHotspotUser(): array
    {
        return $this->service()->GetHotspotUser();
    }

    public function GetPPPSecret(): array
    {
        return $this->service()->GetPPPSecret();
    }

    public function getPPPActive(): array
    {
        return $this->service()->GetPPPActive();
    }

    public function GetPPPProfile(): array
    {
        return $this->service()->GetPPPProfile();
    }
}
