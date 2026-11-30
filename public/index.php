<?php
session_start();

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../app/Database.php';
require_once __DIR__ . '/../app/controllers/AuthController.php';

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

    case 'home':
        echo '<h1>Welkom ' . htmlspecialchars($_SESSION['gebruiker']['naam'] ?? '') . '</h1>';
        break;

    default:
        http_response_code(404);
        echo 'Pagina niet gevonden';
}
