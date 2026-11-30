<?php
session_start();

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../app/Database.php';

$pagina = $_GET['pagina'] ?? 'home';

switch ($pagina) {
    case 'home':
    case 'login':
        require __DIR__ . '/../app/views/auth/login.php';
        break;

    default:
        http_response_code(404);
        echo 'Pagina niet gevonden';
}
