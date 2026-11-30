<?php

require_once __DIR__ . '/../models/Dashboard.php';

class DashboardController
{
    public function index()
    {
        $cijfers = [
            'afspraken_vandaag' => 0,
            'patienten' => 0,
            'open_facturen' => 0,
        ];
        $fout = null;
        $melding = null;

        try {
            $dashboard = new Dashboard();
            $cijfers = $dashboard->cijfers();

            if (array_sum($cijfers) === 0) {
                $melding = 'Er zijn nog geen gegevens beschikbaar.';
            }
        } catch (PDOException $e) {
            $fout = 'Onze excuses, de gegevens kunnen op dit moment niet geladen worden. Probeer het later opnieuw.';
        }

        require __DIR__ . '/../views/dashboard/index.php';
    }
}
