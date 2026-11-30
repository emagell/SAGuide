// DOSERINGSBEREGNER

function beregnDosering() {

    let middel =
        parseFloat(document.getElementById("middel").value);

    let enhed =
        document.getElementById("middelEnhed").value;

    let literOriginal =
        parseFloat(document.getElementById("literOriginal").value);

    let literNy =
        parseFloat(document.getElementById("literNy").value);

    if (isNaN(middel) || isNaN(literOriginal) || isNaN(literNy)) {
        return;
    }

    let ml;

    if (enhed === "dl") {
        ml = middel * 100;
    } else {
        ml = middel;
    }

    let nytMl =
        (ml / literOriginal) * literNy;

    let nytDl =
        nytMl / 100;

    document.getElementById("doseringResultat").innerHTML =
        "<strong>Du skal bruge:</strong><br><br>" +
        nytMl.toFixed(1) + " ml<br>" +
        nytDl.toFixed(2) + " dl";
}

// PROCENTBEREGNER

function beregnProcent() {

    let procent =
        parseFloat(document.getElementById("procent").value);

    let liter =
        parseFloat(document.getElementById("literProcent").value);

    if (isNaN(procent) || isNaN(liter)) {
        return;
    }

    let ml =
        (procent / 100) * (liter * 1000);

    let dl =
        ml / 100;

    document.getElementById("procentResultat").innerHTML =
        "<strong>Du skal bruge:</strong><br><br>" +
        ml.toFixed(1) + " ml<br>" +
        dl.toFixed(2) + " dl";
}

// OMREGNER

function omregn() {

    let vaerdi =
        parseFloat(document.getElementById("værdi").value);

    let fra =
        document.getElementById("fra").value;

    let til =
        document.getElementById("til").value;

    if (isNaN(vaerdi)) {
        return;
    }

    let ml;

    if (fra === "ml") {
        ml = vaerdi;
    }
    else if (fra === "dl") {
        ml = vaerdi * 100;
    }
    else {
        ml = vaerdi * 1000;
    }

    let resultat;

    if (til === "ml") {
        resultat = ml;
    }
    else if (til === "dl") {
        resultat = ml / 100;
    }
    else {
        resultat = ml / 1000;
    }

    document.getElementById("omregnerResultat").innerHTML =
        "<strong>Resultat:</strong><br><br>" +
        resultat.toFixed(2) +
        " " +
        til;
}
