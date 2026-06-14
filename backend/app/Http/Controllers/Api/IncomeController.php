<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\IncomeRequest;
use App\Http\Resources\IncomeResource;
use App\Models\IncomeSource;
use Illuminate\Http\Request;

class IncomeController extends Controller
{
    public function index(Request $r)
    {
        $q = $r->user()->incomes()->latest('date');
        if ($r->filled('business_id')) $q->where('business_id', $r->business_id);
        if ($r->filled('category_id')) $q->where('category_id', $r->category_id);
        if ($r->filled('from')) $q->whereDate('date', '>=', $r->from);
        if ($r->filled('to')) $q->whereDate('date', '<=', $r->to);
        return IncomeResource::collection($q->paginate(20));
    }

    public function store(IncomeRequest $r)
    {
        return new IncomeResource($r->user()->incomes()->create($r->validated()));
    }

    public function show(Request $r, IncomeSource $income)
    {
        $this->owner($r, $income);
        return new IncomeResource($income);
    }

    public function update(IncomeRequest $r, IncomeSource $income)
    {
        $this->owner($r, $income);
        $income->update($r->validated());
        return new IncomeResource($income);
    }

    public function destroy(Request $r, IncomeSource $income)
    {
        $this->owner($r, $income);
        $income->delete();
        return response()->noContent();
    }

    private function owner(Request $r, IncomeSource $income): void
    {
        abort_unless($income->user_id === $r->user()->id, 403);
    }
}