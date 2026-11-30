<?php
session_start();

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../app/Database.php';

$pagina = $_GET['pagina'] ?? 'home';

switch ($pagina) {
    case 'home':
        echo '<h1>' . APP_NAAM . '</h1>';
        break;

    default:
        http_response_code(404);
        echo 'Pagina niet gevonden';
}
