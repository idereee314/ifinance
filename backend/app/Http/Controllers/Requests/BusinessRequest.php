<?php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class BusinessRequest extends FormRequest
{
    public function authorize(): bool { return true; }

    public function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'type' => 'required|string|max:50',
            'currency' => 'required|string|size:3',
            'status' => 'sometimes|in:active,paused,archived',
        ];
    }
}