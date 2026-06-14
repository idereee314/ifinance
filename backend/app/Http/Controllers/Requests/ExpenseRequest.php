<?php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ExpenseRequest extends FormRequest
{
    public function authorize(): bool { return true; }

    public function rules(): array
    {
        return [
            'business_id' => 'nullable|exists:businesses,id',
            'category_id' => 'nullable|exists:categories,id',
            'title' => 'required|string|max:255',
            'amount' => 'required|integer|min:0',
            'currency' => 'required|string|size:3',
            'date' => 'required|date',
            'is_recurring' => 'boolean',
            'frequency' => 'nullable|in:weekly,monthly,yearly',
            'receipt' => 'nullable|file|image|max:5120',
            'notes' => 'nullable|string',
        ];
    }
}