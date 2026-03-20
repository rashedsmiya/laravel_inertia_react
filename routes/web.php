<?php

use App\Http\Controllers\PostController;
use App\Models\Post;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    $posts = Post::latest()->paginate(5);
    return inertia('Home', ['posts' => $posts]);
});

Route::resource('post', PostController::class)->only('index');

Route::resource('posts', PostController::class)->except('index');

