<nav class="menu">
    <div class="menu-logo">SmilePro</div>
    <ul>
        <li><a href="index.php?pagina=dashboard" class="actief">Dashboard</a></li>
        <li><a href="#">Omzet en afspraken</a></li>
        <li><a href="#">Toegangslog</a></li>
        <li><a href="#">Behandelingen en scores</a></li>
    </ul>
    <div class="menu-gebruiker">
        <span><?= htmlspecialchars(Auth::gebruiker()['naam']) ?></span>
        <a href="index.php?pagina=logout">Uitloggen</a>
    </div>
</nav>
