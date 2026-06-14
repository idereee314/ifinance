<?php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CategoryRequest extends FormRequest
{
    public function authorize(): bool { return true; }

    public function rules(): array
    {
        return [
            'type' => 'required|in:income,expense',
            'name' => 'required|string|max:255',
            'parent_id' => 'nullable|exists:categories,id',
            'color' => 'nullable|string|max:20',
        ];
    }
}