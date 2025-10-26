<?php

namespace App\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HomePageController extends Controller
{
    public function about()
    {
        return Inertia::render('expense-tracker/About');
    }

    public function contact()
    {
        return Inertia::render('expense-tracker/ContactUs');
    }

    public function faq()
    {
        return Inertia::render('expense-tracker/Faq');
    }
}
