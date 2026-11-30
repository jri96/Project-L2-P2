<?php $titel = 'Dashboard'; require __DIR__ . '/../layout/header.php'; ?>

<div class="app">
    <?php require __DIR__ . '/../layout/menu.php'; ?>

    <main class="inhoud">
        <h1>Dashboard</h1>
        <p class="subtitel">Overzicht van de praktijk op <?= date('d-m-Y') ?></p>

        <?php if ($fout): ?>
            <div class="melding melding-fout"><?= htmlspecialchars($fout) ?></div>
        <?php elseif ($melding): ?>
            <div class="melding melding-info"><?= htmlspecialchars($melding) ?></div>
        <?php endif; ?>

        <section class="kaarten">
            <div class="kaart">
                <span class="kaart-titel">Afspraken vandaag</span>
                <span class="kaart-waarde"><?= $cijfers['afspraken_vandaag'] ?></span>
            </div>
            <div class="kaart">
                <span class="kaart-titel">Patiënten</span>
                <span class="kaart-waarde"><?= $cijfers['patienten'] ?></span>
            </div>
            <div class="kaart">
                <span class="kaart-titel">Openstaande facturen</span>
                <span class="kaart-waarde"><?= $cijfers['open_facturen'] ?></span>
            </div>
        </section>
    </main>
</div>

<?php require __DIR__ . '/../layout/footer.php'; ?>
