<?php

class Auth
{
    public static function isIngelogd()
    {
        return isset($_SESSION['gebruiker']);
    }

    // beveiligde pagina's: niet ingelogd = terug naar inlogpagina
    public static function vereisLogin()
    {
        if (!self::isIngelogd()) {
            header('Location: index.php?pagina=login');
            exit;
        }
    }

    public static function gebruiker()
    {
        return $_SESSION['gebruiker'] ?? null;
    }
}
