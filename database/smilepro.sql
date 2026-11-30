DROP DATABASE IF EXISTS smilepro;
CREATE DATABASE smilepro;
USE smilepro;

CREATE TABLE gebruikers (
    id            INT          NOT NULL AUTO_INCREMENT,
    naam          VARCHAR(100) NOT NULL,
    email         VARCHAR(150) NOT NULL,
    wachtwoord    VARCHAR(255) NOT NULL,
    rol           ENUM('patient', 'assistent', 'tandarts', 'praktijkmanager') NOT NULL,
    aangemaakt_op DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT pk_gebruikers PRIMARY KEY (id),
    CONSTRAINT uq_gebruikers_email UNIQUE (email)
);

CREATE TABLE toegangslog (
    id           INT          NOT NULL AUTO_INCREMENT,
    gebruiker_id INT          NULL,
    actie        VARCHAR(50)  NOT NULL,
    omschrijving VARCHAR(255) NULL,
    tijdstip     DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT pk_toegangslog PRIMARY KEY (id),
    CONSTRAINT fk_toegangslog_gebruikers FOREIGN KEY (gebruiker_id) REFERENCES gebruikers (id)
);

-- testgebruikers, wachtwoord is overal: Welkom123!
INSERT INTO gebruikers (naam, email, wachtwoord, rol) VALUES
('Joeri Splinter', 'praktijkmanager@smilepro.nl', '$2y$10$viwKAFOsMfu5Ch.O5f2zh.I6LZwxhTXJyTt9OWJhS5gjg2K0pEizO', 'praktijkmanager'),
('Andrej Guzvic', 'assistent@smilepro.nl', '$2y$10$vjV6p1RRGgcfrfWb9P2Wi.NLIo4hx9KDAcp5qAtXSFM8dJmVf4S.m', 'assistent'),
('Finnian van Beek', 'tandarts@smilepro.nl', '$2y$10$urbg0n3Q6olVBtS1cYhUZOhxaoEorXKVCx6.Eu572VHLWqHSk.1oe', 'tandarts'),
('Arda Ozkaya', 'patient@smilepro.nl', '$2y$10$m8rBQr3xR0YCu3WvQkcT2ehATL7Z9r5bP0/fLRAdi5kXCHGpSV05u', 'patient');
