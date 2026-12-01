// INSCRIPTION
const n = document.getElementById("n");

if (n) {
    const p = document.getElementById("p");
    const em = document.getElementById("em");
    const tel = document.getElementById("tel");
    const mp = document.getElementById("mp");
    const form = document.querySelector("form");

    form.addEventListener("submit", function() {
        if (n.value === "" || p.value === "" || em.value === "" || tel.value === "" || mp.value === "") {
            alert("Veuillez remplir tous les champs");
        }
        else {
            alert("Inscription réussie !");
        }
    });
}


// CONNEXION
const email = document.getElementById("em");

if (email && !n) {
    const password = document.getElementById("mp");
    const form = document.querySelector("form");

    form.addEventListener("submit", function() {
        if (email.value === "" || password.value === "") {
            alert("Veuillez remplir tous les champs");
        }
        else {
            alert("Connexion réussie !");
        }
    });
}


// CONTACT
const message = document.getElementById("mes");

if (message) {
    const nom = document.getElementById("nom");
    const form = document.querySelector("form");

    form.addEventListener("submit", function() {
        if (nom.value === "" || message.value === "") {
            alert("Veuillez remplir tous les champs");
        }
        else {
            alert("Message envoyé !");
        }
    });
}


// RESERVATION
const voiture = document.getElementById("v");

if (voiture) {
    const depart = document.getElementById("dep");
    const retour = document.getElementById("ret");
    const form = document.querySelector("form");
    const total = form.querySelector("input[readonly]");

    function calculerPrix() {
        if (voiture.value === "" || depart.value === "" || retour.value === "") {
            total.value = "";
            return false;
        }

        const date1 = new Date(depart.value);
        const date2 = new Date(retour.value);

        const jours = (date2 - date1);

        if (jours <= 0) {
            total.value = "Dates invalides";
            return false;
        }

        let prix = 0;

        if (voiture.value === "Kia Picanto") {
            prix = 100;
        }
        else if (voiture.value === "Renault Clio") {
            prix = 120;
        }
        else if (voiture.value === "Peugeot 3008") {
            prix = 220;
        }
        else if (voiture.value === "Mercedes Classe C") {
            prix = 350;
        }
        else if (voiture.value === "Range Rover") {
            prix = 750;
        }
        else if (voiture.value === "Porsche") {
            prix = 950;
        }

        total.value = jours + " jours - " + (jours * prix) + " DT";
    }

    voiture.addEventListener("change", calculerPrix);
    depart.addEventListener("change", calculerPrix);
    retour.addEventListener("change", calculerPrix);

   form.addEventListener("submit", function() {

    if (voiture.value === "" || depart.value === "" || retour.value === "") {
        alert("Veuillez remplir tous les champs");
    }
    else {
        alert("Réservation réussie !");
    }
    });
}
