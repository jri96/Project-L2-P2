<?php

require_once __DIR__ . '/../models/Dashboard.php';

class DashboardController
{
    public function index()
    {
        $dashboard = new Dashboard();
        $cijfers = $dashboard->cijfers();

        require __DIR__ . '/../views/dashboard/index.php';
    }
}
