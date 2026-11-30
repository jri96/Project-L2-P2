// controleert het inlogformulier voordat het verstuurd wordt
const form = document.getElementById('login-form');
const foutMelding = document.getElementById('js-fout');

form.addEventListener('submit', function (event) {
    const email = document.getElementById('email').value.trim();
    const wachtwoord = document.getElementById('wachtwoord').value;

    let fout = '';

    if (email === '' || wachtwoord === '') {
        fout = 'Vul je e-mailadres en wachtwoord in.';
    } else if (!email.includes('@')) {
        fout = 'Vul een geldig e-mailadres in.';
    }

    if (fout !== '') {
        event.preventDefault();
        foutMelding.textContent = fout;
        foutMelding.classList.remove('verborgen');
    }
});
