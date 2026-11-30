-- US-01 Registratiepagina maken (#234)
-- Eigenaar: Arda Özkaya, Sprint 1
-- Wireframe: wireframes/registratie.html
--
-- Slaat een nieuw patiëntaccount op, inclusief contact, adres en medisch dossier,
-- en legt de privacytoestemming vast met versie.
-- Een leeg verplicht veld of een bestaand e-mailadres maakt geen account.
-- Het volledige SmilePro-schema staat in schema.sql.
-- Uitvoeren: mysql -u root -p < database/us01-registratie.sql

CREATE DATABASE IF NOT EXISTS smilepro CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE smilepro;

CREATE TABLE IF NOT EXISTS gebruiker (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  rol              ENUM('patient','assistent','tandarts','manager') NOT NULL,
  voornaam         VARCHAR(50)  NOT NULL,
  achternaam       VARCHAR(80)  NOT NULL,
  email            VARCHAR(120) NULL UNIQUE,
  wachtwoord_hash  VARCHAR(255) NULL,
  geboortedatum    DATE         NULL,
  telefoon         VARCHAR(20)  NULL,
  adres            VARCHAR(120) NULL,
  postcode         VARCHAR(7)   NULL,
  woonplaats       VARCHAR(60)  NULL,
  medisch          TEXT         NULL,
  verwijderd_op    DATETIME     NULL,
  aangemaakt_op    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS privacyverklaring (
  versie        VARCHAR(30) PRIMARY KEY,
  geldig_vanaf  DATE NOT NULL
);

CREATE TABLE IF NOT EXISTS toestemming (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  gebruiker_id    INT NOT NULL,
  versie          VARCHAR(30) NOT NULL,
  gegeven_op      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  ingetrokken_op  DATETIME NULL,
  FOREIGN KEY (gebruiker_id) REFERENCES gebruiker(id) ON DELETE CASCADE,
  FOREIGN KEY (versie) REFERENCES privacyverklaring(versie)
);

INSERT IGNORE INTO privacyverklaring (versie, geldig_vanaf) VALUES ('v1.2', '2026-09-01');

-- Demo-account zodat "Dit e-mailadres is al in gebruik." te testen is.
-- Wachtwoord: Welkom123! (PHP password_hash)
INSERT INTO gebruiker (
  rol, voornaam, achternaam, email, wachtwoord_hash, geboortedatum,
  telefoon, adres, postcode, woonplaats, medisch
)
SELECT 'patient', 'Emma', 'de Boer', 'patient@smilepro.nl',
       '$2y$10$Ha94jw7ngkXd7tH91ADIUuRae7cyW6RGr0OrmbomYDfGf94i5fgRe',
       '1994-03-12', '06-12345678', 'Lijnbaan 12', '3012 EL', 'Rotterdam',
       'Allergisch voor penicilline.'
WHERE NOT EXISTS (SELECT 1 FROM gebruiker WHERE email = 'patient@smilepro.nl');

INSERT INTO toestemming (gebruiker_id, versie, gegeven_op)
SELECT g.id, 'v1.2', '2026-09-02 10:00:00'
FROM gebruiker g
WHERE g.email = 'patient@smilepro.nl'
  AND NOT EXISTS (
    SELECT 1 FROM toestemming t WHERE t.gebruiker_id = g.id AND t.versie = 'v1.2'
  );
DROP PROCEDURE IF EXISTS sp_registreer_patient;
DELIMITER $$
CREATE PROCEDURE sp_registreer_patient(
  IN p_voornaam VARCHAR(50),
  IN p_achternaam VARCHAR(80),
  IN p_email VARCHAR(120),
  IN p_wachtwoord_hash VARCHAR(255),
  IN p_geboortedatum DATE,
  IN p_telefoon VARCHAR(20),
  IN p_adres VARCHAR(120),
  IN p_postcode VARCHAR(7),
  IN p_woonplaats VARCHAR(60),
  IN p_medisch TEXT,
  IN p_privacy_akkoord TINYINT,
  IN p_privacy_versie VARCHAR(30)
)
BEGIN
  IF p_voornaam IS NULL OR CHAR_LENGTH(TRIM(p_voornaam)) = 0
     OR p_achternaam IS NULL OR CHAR_LENGTH(TRIM(p_achternaam)) = 0
     OR p_geboortedatum IS NULL
     OR p_telefoon IS NULL OR CHAR_LENGTH(TRIM(p_telefoon)) = 0
     OR p_adres IS NULL OR CHAR_LENGTH(TRIM(p_adres)) = 0
     OR p_postcode IS NULL OR CHAR_LENGTH(TRIM(p_postcode)) = 0
     OR p_woonplaats IS NULL OR CHAR_LENGTH(TRIM(p_woonplaats)) = 0
     OR p_email IS NULL OR CHAR_LENGTH(TRIM(p_email)) = 0
     OR p_wachtwoord_hash IS NULL OR CHAR_LENGTH(TRIM(p_wachtwoord_hash)) = 0
  THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Dit veld is verplicht.';
  END IF;

  IF p_geboortedatum > CURRENT_DATE THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'De geboortedatum mag niet in de toekomst liggen.';
  END IF;

  IF p_privacy_akkoord IS NULL OR p_privacy_akkoord <> 1 THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Je moet akkoord gaan met de privacyverklaring om verder te gaan.';
  END IF;

  IF NOT EXISTS (SELECT 1 FROM privacyverklaring WHERE versie = p_privacy_versie) THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Onze excuses, er is iets misgegaan. Probeer het later opnieuw.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM gebruiker
    WHERE email = TRIM(p_email) AND verwijderd_op IS NULL
  ) THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Dit e-mailadres is al in gebruik.';
  END IF;

  START TRANSACTION;
  BEGIN
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
      ROLLBACK;
      SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Onze excuses, er is iets misgegaan. Probeer het later opnieuw.';
    END;

    INSERT INTO gebruiker (
      rol, voornaam, achternaam, email, wachtwoord_hash,
      geboortedatum, telefoon, adres, postcode, woonplaats, medisch
    ) VALUES (
      'patient', TRIM(p_voornaam), TRIM(p_achternaam), TRIM(p_email), p_wachtwoord_hash,
      p_geboortedatum, TRIM(p_telefoon), TRIM(p_adres), TRIM(p_postcode), TRIM(p_woonplaats),
      NULLIF(TRIM(IFNULL(p_medisch, '')), '')
    );

    INSERT INTO toestemming (gebruiker_id, versie)
    VALUES (LAST_INSERT_ID(), p_privacy_versie);
    COMMIT;
  END;
END$$
DELIMITER ;
