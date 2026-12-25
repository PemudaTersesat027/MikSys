<?php

namespace App\Services;

use App\Models\Router;
use Illuminate\Support\Facades\Crypt;
use RouterOS\Client;
use RouterOS\Query;
use RuntimeException;

class MikrotikService
{
    protected ?Client $client = null;

    public function __construct(
        protected Router $router
    ) {}

    /**
     * Membuat koneksi ke MikroTik.
     */
    public function connect(): Client
    {
        if ($this->client !== null) {
            return $this->client;
        }

        try {
            $this->client = new Client([
                'host' => $this->router->host,
                'user' => $this->router->username,
                'pass' => Crypt::decryptString($this->router->password),
                'port' => (int) ($this->router->port ?: 8728),
                'timeout' => 5,
                'attempts' => 2,
            ]);

            return $this->client;

        } catch (\Throwable $e) {
            throw new RuntimeException(
                'Gagal terhubung ke MikroTik: '.$e->getMessage(),
                previous: $e
            );
        }
    }

    /**
     * Menjalankan query RouterOS.
     */
    public function query(Query $query): array
    {
        return $this->connect()->query($query)->read();
    }

    /**
     * Mengambil semua data dari sebuah menu RouterOS.
     */
    public function get(string $path): array
    {
        return $this->query(
            new Query($path)
        );
    }

    /**
     * Menutup koneksi.
     */
    public function disconnect(): void
    {
        $this->client = null;
    }

    public function GetSystemResource()
    {
        return $this->get('/system/resource/print')[0] ?? [];
    }

    public function GetSystemHealth()
    {
        return $this->get('/system/health/print')[0] ?? [];
    }

    public function GetInterfaces(): array
    {
        $interfaces = $this->get('/interface/print');
        $this->throwIfApiFailed($interfaces);

        return array_values(array_map(
            static fn (array $interface): array => [
                'name' => (string) ($interface['name'] ?? ''),
                'type' => (string) ($interface['type'] ?? 'unknown'),
                'running' => ($interface['running'] ?? 'false') === 'true',
                'disabled' => ($interface['disabled'] ?? 'false') === 'true',
            ],
            array_filter($interfaces, static fn (array $interface): bool => isset($interface['name']))
        ));
    }

    public function GetInterfaceTraffic(string $interface): array
    {
        $traffic = $this->query(new Query('/interface/monitor-traffic', [
            '=interface='.$interface,
            '=once=',
        ]));
        $this->throwIfApiFailed($traffic);

        $traffic = $traffic[0] ?? [];

        return [
            'rx_bps' => (int) ($traffic['rx-bits-per-second'] ?? 0),
            'tx_bps' => (int) ($traffic['tx-bits-per-second'] ?? 0),
            'rx_pps' => (int) ($traffic['rx-packets-per-second'] ?? 0),
            'tx_pps' => (int) ($traffic['tx-packets-per-second'] ?? 0),
        ];
    }

    public function GetHotspotsProfile()
    {
        return $this->get('/ip/hotspot/user/profile/print')[0] ?? [];
    }

    public function GetHotspotUser()
    {
        return $this->get('/ip/hotspot/user/print')[0] ?? [];
    }

    public function GetPPPProfile()
    {
        return $this->get('/ppp/profile/print')[0] ?? [];
    }

    public function GetPPPSecret()
    {
        return $this->get('/ppp/secret/print')[0] ?? [];
    }

    public function GetPPPActive()
    {
        return $this->get('/ppp/active/print')[0] ?? [];
    }

    private function throwIfApiFailed(array $response): void
    {
        if (isset($response['after']['message'])) {
            throw new RuntimeException('MikroTik API error: '.$response['after']['message']);
        }
    }
}
