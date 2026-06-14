<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\CategoryRequest;
use App\Http\Resources\CategoryResource;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function index(Request $r)
    {
        $q = $r->user()->categories();
        if ($r->filled('type')) $q->where('type', $r->type);
        return CategoryResource::collection($q->orderBy('name')->get());
    }

    public function store(CategoryRequest $r)
    {
        return new CategoryResource($r->user()->categories()->create($r->validated()));
    }

    public function update(CategoryRequest $r, Category $category)
    {
        abort_unless($category->user_id === $r->user()->id, 403);
        $category->update($r->validated());
        return new CategoryResource($category);
    }

    public function destroy(Request $r, Category $category)
    {
        abort_unless($category->user_id === $r->user()->id, 403);
        $category->delete();
        return response()->noContent();
    }
}