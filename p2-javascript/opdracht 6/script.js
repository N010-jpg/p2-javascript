//maak een functie aan die de kleur aanpast van de h1//
function kleuraanpassen() {

    //haal het element title op uit het html bestand //
    let title = document.getElementById('title');
    //maak de text een bepaalde kleur//
    title.style.color = 'red';
   //maak de inhoud van de h1 een andere tekst//
    title.innerHTML='inhoud is aangepast';
}
kleuraanpassen();
