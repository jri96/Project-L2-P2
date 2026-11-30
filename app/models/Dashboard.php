<?php

class Dashboard
{
    public function afsprakenVandaag()
    {
        $sql = "SELECT COUNT(*) FROM afspraken WHERE datum = CURDATE() AND status <> 'geannuleerd'";
        return (int) Database::connect()->query($sql)->fetchColumn();
    }

    public function aantalPatienten()
    {
        $sql = 'SELECT COUNT(*) FROM patienten';
        return (int) Database::connect()->query($sql)->fetchColumn();
    }

    public function openstaandeFacturen()
    {
        $sql = "SELECT COUNT(*) FROM facturen WHERE status = 'open'";
        return (int) Database::connect()->query($sql)->fetchColumn();
    }

    public function cijfers()
    {
        return [
            'afspraken_vandaag' => $this->afsprakenVandaag(),
            'patienten' => $this->aantalPatienten(),
            'open_facturen' => $this->openstaandeFacturen(),
        ];
    }
}
