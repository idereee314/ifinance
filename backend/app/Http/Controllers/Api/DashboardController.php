<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\DashboardService;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function __construct(private DashboardService $service) {}

    public function index(Request $r)
    {
        $year = now()->year;
        $from = $r->get('from', "$year-01-01");
        $to = $r->get('to', "$year-12-31");

        return response()->json($this->service->getSummary($r->user(), $from, $to));
    }
}