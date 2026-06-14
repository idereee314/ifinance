<?php
namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\DB;

class DashboardService
{
    public function getSummary(User $user, string $from, string $to): array
    {
        $income = (int) $user->incomes()
            ->whereBetween('date', [$from, $to])
            ->sum('amount');

        $expenses = (int) $user->expenses()
            ->whereBetween('date', [$from, $to])
            ->sum('amount');

        $recurringIncome = (int) $user->incomes()
            ->whereBetween('date', [$from, $to])
            ->where('is_recurring', true)
            ->sum('amount');

        $businesses = $user->businesses()
            ->where('status', 'active')
            ->with(['incomes' => fn($q) => $q->whereBetween('date', [$from, $to]),
                    'expenses' => fn($q) => $q->whereBetween('date', [$from, $to])])
            ->get()
            ->map(fn($b) => [
                'id' => $b->id,
                'name' => $b->name,
                'type' => $b->type,
                'income' => (int) $b->incomes->sum('amount'),
                'expenses' => (int) $b->expenses->sum('amount'),
                'profit' => (int) $b->incomes->sum('amount') - (int) $b->expenses->sum('amount'),
            ])
            ->sortByDesc('profit')
            ->values();

        $cashflow = $this->getCashflow($user, $from, $to);

        return [
            'income' => $income,
            'expenses' => $expenses,
            'profit' => $income - $expenses,
            'recurring_income' => $recurringIncome,
            'businesses' => $businesses,
            'cashflow' => $cashflow,
        ];
    }

    private function getCashflow(User $user, string $from, string $to): array
    {
        $incomes = $user->incomes()
            ->whereBetween('date', [$from, $to])
            ->selectRaw("TO_CHAR(date, 'Mon') as month, EXTRACT(MONTH FROM date) as month_num, SUM(amount) as total")
            ->groupByRaw("TO_CHAR(date, 'Mon'), EXTRACT(MONTH FROM date)")
            ->orderByRaw("EXTRACT(MONTH FROM date)")
            ->pluck('total', 'month');

        $expenses = $user->expenses()
            ->whereBetween('date', [$from, $to])
            ->selectRaw("TO_CHAR(date, 'Mon') as month, EXTRACT(MONTH FROM date) as month_num, SUM(amount) as total")
            ->groupByRaw("TO_CHAR(date, 'Mon'), EXTRACT(MONTH FROM date)")
            ->orderByRaw("EXTRACT(MONTH FROM date)")
            ->pluck('total', 'month');

        $months = $incomes->keys()->merge($expenses->keys())->unique()->values();

        return $months->map(fn($m) => [
            'month' => $m,
            'income' => (int) ($incomes[$m] ?? 0),
            'expenses' => (int) ($expenses[$m] ?? 0),
            'profit' => (int) ($incomes[$m] ?? 0) - (int) ($expenses[$m] ?? 0),
        ])->values()->toArray();
    }
}