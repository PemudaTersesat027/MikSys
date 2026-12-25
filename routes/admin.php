<?php

use App\Http\Controllers\Admin\BandwidthController;
use App\Http\Controllers\Admin\RouterController;
use Illuminate\Support\Facades\Route;

Route::get('/Admin/Bandwidth', [BandwidthController::class, 'index'])->middleware('auth')->name('admin.bandwidth.index');
Route::get('/Admin/Bandwidth/Data', [BandwidthController::class, 'data'])->middleware('auth')->name('admin.bandwidth.data');

Route::get('/Admin/Router', [RouterController::class, 'index'])->middleware('auth')->name('admin.router.index');
Route::post('/Admin/Router/Add', [RouterController::class, 'store'])->middleware('auth')->name('admin.router.store');
Route::put('/Admin/Router/Update/{router}', [RouterController::class, 'update'])->middleware('auth')->name('admin.router.update');
Route::delete('/Admin/Router/Delete/{router}', [RouterController::class, 'destroy'])->middleware('auth')->name('admin.router.destroy');
