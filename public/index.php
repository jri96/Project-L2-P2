<?php
session_start();

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../app/Database.php';
require_once __DIR__ . '/../app/Auth.php';
require_once __DIR__ . '/../app/controllers/AuthController.php';
require_once __DIR__ . '/../app/controllers/DashboardController.php';

$pagina = $_GET['pagina'] ?? 'login';

switch ($pagina) {
    case 'login':
        $auth = new AuthController();
        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            $auth->login();
        } else {
            $auth->loginForm();
        }
        break;

    case 'logout':
        $auth = new AuthController();
        $auth->logout();
        break;

    case 'home':
        Auth::vereisLogin();
        $melding = Auth::melding();
        if ($melding) {
            echo '<p class="melding melding-fout">' . htmlspecialchars($melding) . '</p>';
        }
        echo '<h1>Welkom ' . htmlspecialchars(Auth::gebruiker()['naam']) . '</h1>';
        echo '<a href="index.php?pagina=logout">Uitloggen</a>';
        break;

    case 'dashboard':
        Auth::vereisRol('praktijkmanager');
        $dashboard = new DashboardController();
        $dashboard->index();
        break;

    default:
        http_response_code(404);
        echo 'Pagina niet gevonden';
}
