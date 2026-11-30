<?php

class Toegangslog
{
    public function vastleggen($gebruikerId, $actie, $omschrijving = null)
    {
        $sql = 'INSERT INTO toegangslog (gebruiker_id, actie, omschrijving) VALUES (:gebruiker_id, :actie, :omschrijving)';
        $stmt = Database::connect()->prepare($sql);
        $stmt->execute([
            ':gebruiker_id' => $gebruikerId,
            ':actie' => $actie,
            ':omschrijving' => $omschrijving,
        ]);
    }
}
