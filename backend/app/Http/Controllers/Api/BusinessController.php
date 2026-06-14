<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\BusinessRequest;
use App\Http\Resources\BusinessResource;
use App\Models\Business;
use Illuminate\Http\Request;

class BusinessController extends Controller
{
    public function index(Request $r)
    {
        return BusinessResource::collection($r->user()->businesses()->latest()->get());
    }

    public function store(BusinessRequest $r)
    {
        $business = $r->user()->businesses()->create($r->validated());
        return new BusinessResource($business);
    }

    public function show(Request $r, Business $business)
    {
        $this->authorizeOwner($r, $business);
        return new BusinessResource($business);
    }

    public function update(BusinessRequest $r, Business $business)
    {
        $this->authorizeOwner($r, $business);
        $business->update($r->validated());
        return new BusinessResource($business);
    }

    public function destroy(Request $r, Business $business)
    {
        $this->authorizeOwner($r, $business);
        $business->delete();
        return response()->noContent();
    }

    private function authorizeOwner(Request $r, Business $business): void
    {
        abort_unless($business->user_id === $r->user()->id, 403);
    }
}