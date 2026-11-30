<?php

require_once __DIR__ . '/../models/Gebruiker.php';
require_once __DIR__ . '/../models/Toegangslog.php';

class AuthController
{
    // startpagina per rol
    private $startpaginas = [
        'praktijkmanager' => 'dashboard',
        'assistent' => 'home',
        'tandarts' => 'home',
        'patient' => 'home',
    ];

    public function loginForm()
    {
        $fout = null;
        $email = '';
        require __DIR__ . '/../views/auth/login.php';
    }

    public function login()
    {
        $email = trim($_POST['email'] ?? '');
        $wachtwoord = $_POST['wachtwoord'] ?? '';

        $gebruikerModel = new Gebruiker();
        $gebruiker = $gebruikerModel->zoekOpEmail($email);

        if (!$gebruiker || !password_verify($wachtwoord, $gebruiker['wachtwoord'])) {
            $fout = 'E-mailadres of wachtwoord is onjuist.';
            require __DIR__ . '/../views/auth/login.php';
            return;
        }

        session_regenerate_id(true);
        $_SESSION['gebruiker'] = [
            'id' => $gebruiker['id'],
            'naam' => $gebruiker['naam'],
            'rol' => $gebruiker['rol'],
        ];

        $log = new Toegangslog();
        $log->vastleggen($gebruiker['id'], 'ingelogd', 'Ingelogd als ' . $gebruiker['rol']);

        header('Location: index.php?pagina=' . $this->startpaginas[$gebruiker['rol']]);
        exit;
    }

    public function logout()
    {
        if (Auth::isIngelogd()) {
            $log = new Toegangslog();
            $log->vastleggen(Auth::gebruiker()['id'], 'uitgelogd');
        }

        $_SESSION = [];
        session_destroy();

        header('Location: index.php?pagina=login');
        exit;
    }
}
