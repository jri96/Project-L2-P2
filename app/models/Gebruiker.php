<?php

class Gebruiker
{
    public function zoekOpEmail($email)
    {
        $sql = 'SELECT id, naam, email, wachtwoord, rol FROM gebruikers WHERE email = :email';
        $stmt = Database::connect()->prepare($sql);
        $stmt->execute([':email' => $email]);

        return $stmt->fetch();
    }
}
