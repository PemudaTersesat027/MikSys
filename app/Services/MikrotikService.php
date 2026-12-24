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
}
