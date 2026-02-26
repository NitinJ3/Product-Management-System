<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    protected $table = 'Categorys';
    protected $fillable = ['name', 'description', 'status'];
    public $timestamps = false;
}
