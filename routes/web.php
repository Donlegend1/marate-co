<?php

use App\Http\Controllers\HomeController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\GalleryController;
use App\Http\Controllers\SitemapController;
use App\Http\Controllers\TestimonialController;
use App\Http\Controllers\Admin\ProductController as AdminProductController;
use App\Http\Controllers\Admin\MessageController as AdminMessageController;
use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Public client pages
Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/about', fn() => Inertia::render('About'))->name('about');
Route::get('/products', [ProductController::class, 'index'])->name('products.index');
Route::get('/products/{slug}', [ProductController::class, 'show'])->name('products.show');
Route::get('/gallery', [GalleryController::class, 'index'])->name('gallery');
Route::get('/faq', fn() => Inertia::render('FAQ'))->name('faq');
Route::get('/contact', fn() => Inertia::render('Contact'))->name('contact');
Route::post('/contact', [ContactController::class, 'store'])->name('contact.store');
Route::post('/testimonials', [TestimonialController::class, 'store'])->name('testimonials.store');

// SEO / Search Engines
Route::get('/sitemap.xml', [SitemapController::class, 'index'])->name('sitemap');
Route::get('/robots.txt', function () {
    $content = "User-agent: *\n" .
               "Allow: /\n" .
               "Disallow: /admin\n" .
               "Disallow: /login\n" .
               "Disallow: /register\n" .
               "Disallow: /password/\n" .
               "Disallow: /dashboard\n\n" .
               "Sitemap: " . route('sitemap');
    return response($content, 200)->header('Content-Type', 'text/plain');
})->name('robots');

// User dashboard (default fallback/authenticated)
Route::get('/dashboard', function () {
    return redirect()->route('admin.dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

// Profile routes (authenticated)
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// Admin panel routes (authenticated)
Route::middleware(['auth'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', function () {
        // Query some quick stats
        $stats = [
            'totalProperties' => \App\Models\Product::count(),
            'saleCount' => \App\Models\Product::where('category', 'sale')->count() + \App\Models\Product::where('category', 'land')->count(),
            'rentCount' => \App\Models\Product::where('category', 'rental')->count(),
            'offPlanCount' => \App\Models\Product::where('category', 'off-plan')->count(),
            'totalMessages' => \App\Models\ContactMessage::count(),
        ];
        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats
        ]);
    })->name('dashboard');

    // Properties CRUD
    Route::get('/properties', [AdminProductController::class, 'index'])->name('properties.index');
    Route::get('/properties/create', [AdminProductController::class, 'create'])->name('properties.create');
    Route::post('/properties', [AdminProductController::class, 'store'])->name('properties.store');
    Route::post('/properties/upload-image', [AdminProductController::class, 'uploadImage'])->name('properties.upload-image');
    Route::get('/properties/{id}/edit', [AdminProductController::class, 'edit'])->name('properties.edit');
    Route::put('/properties/{id}', [AdminProductController::class, 'update'])->name('properties.update');
    Route::delete('/properties/{id}', [AdminProductController::class, 'destroy'])->name('properties.destroy');

    // Messages listing
    Route::get('/messages', [AdminMessageController::class, 'index'])->name('messages.index');
    Route::delete('/messages/{id}', [AdminMessageController::class, 'destroy'])->name('messages.destroy');
});

require __DIR__.'/auth.php';
