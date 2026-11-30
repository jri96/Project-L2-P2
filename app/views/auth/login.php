<?php $titel = 'Inloggen'; require __DIR__ . '/../layout/header.php'; ?>

<main class="login-pagina">
    <form class="login-form" id="login-form" method="post" action="index.php?pagina=login">
        <h1>SmilePro</h1>
        <p class="subtitel">Log in met je e-mailadres en wachtwoord</p>

        <?php if (!empty($fout)): ?>
            <div class="melding melding-fout"><?= htmlspecialchars($fout) ?></div>
        <?php endif; ?>

        <label for="email">E-mailadres</label>
        <input type="email" id="email" name="email" value="<?= htmlspecialchars($email ?? '') ?>" required>

        <label for="wachtwoord">Wachtwoord</label>
        <input type="password" id="wachtwoord" name="wachtwoord" required>

        <p class="melding melding-fout verborgen" id="js-fout"></p>

        <button type="submit">Inloggen</button>
    </form>
</main>

<script src="js/login.js"></script>

<?php require __DIR__ . '/../layout/footer.php'; ?>
