<?php

use App\Http\Controllers\Admin\HotspotProfileController;
use App\Http\Controllers\Admin\HotspotUserController;
use App\Http\Controllers\Admin\RouterController;
use Illuminate\Support\Facades\Route;

Route::get("/Admin/Router", [RouterController::class,"index"])->middleware('auth')->name("admin.router.index");
Route::post("/Admin/Router/Add", [RouterController::class,"store"])->middleware('auth')->name("admin.router.store");
Route::put("/Admin/Router/Update/{router}", [RouterController::class,"update"])->middleware("auth")->name("admin.router.update");
Route::delete("/Admin/Router/Delete/{router}", [RouterController::class,"destroy"])->middleware("auth")->name("admin.router.destroy");

Route::get("/Admin/Hotspot/Profile", [HotspotProfileController::class, "index"])->middleware("auth")->name("admin.hotspot.profile.index");

Route::get("/Admin/Hotspot/User", [HotspotUserController::class, "index"])->middleware("auth")->name("admin.hotspot.user.index");
