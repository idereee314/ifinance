<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ExpenseRequest;
use App\Http\Resources\ExpenseResource;
use App\Models\Expense;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ExpenseController extends Controller
{
    public function index(Request $r)
    {
        $q = $r->user()->expenses()->latest('date');
        if ($r->filled('business_id')) $q->where('business_id', $r->business_id);
        if ($r->filled('category_id')) $q->where('category_id', $r->category_id);
        if ($r->filled('from')) $q->whereDate('date', '>=', $r->from);
        if ($r->filled('to')) $q->whereDate('date', '<=', $r->to);
        return ExpenseResource::collection($q->paginate(20));
    }

    public function store(ExpenseRequest $r)
    {
        $data = $this->payload($r);
        return new ExpenseResource($r->user()->expenses()->create($data));
    }

    public function show(Request $r, Expense $expense)
    {
        $this->owner($r, $expense);
        return new ExpenseResource($expense);
    }

    public function update(ExpenseRequest $r, Expense $expense)
    {
        $this->owner($r, $expense);
        $data = $this->payload($r, $expense);
        $expense->update($data);
        return new ExpenseResource($expense);
    }

    public function destroy(Request $r, Expense $expense)
    {
        $this->owner($r, $expense);
        if ($expense->receipt_path) Storage::disk('public')->delete($expense->receipt_path);
        $expense->delete();
        return response()->noContent();
    }

    private function payload(Request $r, ?Expense $expense = null): array
    {
        $data = $r->safe()->except('receipt');
        if ($r->hasFile('receipt')) {
            if ($expense?->receipt_path) Storage::disk('public')->delete($expense->receipt_path);
            $data['receipt_path'] = $r->file('receipt')->store('receipts', 'public');
        }
        return $data;
    }

    private function owner(Request $r, Expense $expense): void
    {
        abort_unless($expense->user_id === $r->user()->id, 403);
    }
}