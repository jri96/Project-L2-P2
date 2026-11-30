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

    // alleen gebruikers met een van deze rollen mogen verder
    public static function vereisRol($rollen)
    {
        self::vereisLogin();

        if (!in_array(self::gebruiker()['rol'], (array) $rollen)) {
            $_SESSION['melding'] = 'Je hebt geen toegang tot deze pagina.';
            header('Location: index.php?pagina=home');
            exit;
        }
    }

    // melding een keer laten zien en daarna weghalen
    public static function melding()
    {
        $melding = $_SESSION['melding'] ?? null;
        unset($_SESSION['melding']);

        return $melding;
    }

    public static function gebruiker()
    {
        return $_SESSION['gebruiker'] ?? null;
    }
}
