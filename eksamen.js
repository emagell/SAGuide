let score = 0;

const multipleChoiceQuestions = [

{
question: "Hvilken type kemi bruges primært mod kalk?",
options: [
"Neutral kemi",
"Sur kemi",
"Alkalisk kemi"
],
correct: 1,
feedback: "Korrekt. Sur kemi bruges til kalk og mineralaflejringer."
},

{
question: "Hvilken type kemi bruges mod fedt?",
options: [
"Alkalisk kemi",
"Sur kemi",
"Neutral kemi"
],
correct: 0,
feedback: "Korrekt. Alkalisk kemi bruges mod fedt og olie."
},

{
question: "Hvad er pH 7?",
options: [
"Sur",
"Alkalisk",
"Neutral"
],
correct: 2,
feedback: "Korrekt. pH 7 er neutral."
},

{
question: "Hvilken farve bruges typisk til sanitet?",
options: [
"Blå",
"Rød",
"Grøn"
],
correct: 1,
feedback: "Korrekt. Rød bruges typisk til sanitetsområder."
},

{
question: "Hvad er en porøs overflade?",
options: [
"Kan optage væske",
"Kan ikke optage væske",
"Er lavet af metal"
],
correct: 0,
feedback: "Korrekt. Porøse materialer suger væske til sig."
},

{
question: "Hvilket værnemiddel bruges oftest ved toiletrengøring?",
options: [
"Visir",
"Handsker",
"Beskyttelsesdragt"
],
correct: 1,
feedback: "Korrekt. Handsker bruges næsten altid ved toiletrengøring."
},

{
question: "Hvad er indirekte smitte?",
options: [
"Smitte gennem overflader",
"Smitte ved håndtryk",
"Smitte gennem luften"
],
correct: 0,
feedback: "Korrekt. Indirekte smitte sker via genstande og overflader."
},

{
question: "Hvilken gulvtype er typisk mest følsom overfor vand?",
options: [
"Vinyl",
"Træ",
"Klinker"
],
correct: 1,
feedback: "Korrekt. Trægulve tåler dårligt store mængder vand."
},

{
question: "Hvad bruges neutral kemi typisk til?",
options: [
"Kalk",
"Daglig rengøring",
"Fedt"
],
correct: 1,
feedback: "Korrekt. Neutral kemi anvendes ofte til daglig rengøring."
},

{
question: "Hvilken metode bruger mindst vand?",
options: [
"Våd rengøring",
"Fugtig rengøring",
"Tør rengøring"
],
correct: 2,
feedback: "Korrekt. Tør rengøring bruger ikke vand."
},

{
question: "Hvorfor bruger man farvekoder?",
options: [
"For pænere udstyr",
"For at undgå krydssmitte",
"For at spare kemi"
],
correct: 1,
feedback: "Korrekt. Farvekoder hjælper med at undgå krydssmitte."
},

{
question: "Hvad betyder kontakttid?",
options: [
"Tiden produktet virker på overfladen",
"Tiden man bruger på arbejdet",
"Tiden vandet tørrer"
],
correct: 0,
feedback: "Korrekt. Kontakttid er den tid kemien skal virke."
},

{
question: "Hvad skal man gøre før desinfektion?",
options: [
"Rengøre først",
"Skylle først",
"Polere først"
],
correct: 0,
feedback: "Korrekt. Rengøring udføres før desinfektion."
},

{
question: "Hvad bruges skumrengøring ofte til?",
options: [
"Lodrette flader",
"Lofter",
"Vinduer"
],
correct: 0,
feedback: "Korrekt. Skum hænger bedre på lodrette flader."
},

{
question: "Hvilken farve bruges typisk til inventar?",
options: [
"Blå",
"Rød",
"Gul"
],
correct: 0,
feedback: "Korrekt. Blå bruges ofte til inventar."
},

{
question: "Hvad tåler marmor dårligt?",
options: [
"Neutral kemi",
"Sur kemi",
"Rent vand"
],
correct: 1,
feedback: "Korrekt. Sur kemi kan beskadige marmor."
},

{
question: "Hvilken type kontrol er ATP-måling?",
options: [
"Subjektiv",
"Objektiv",
"Visuel"
],
correct: 1,
feedback: "Korrekt. ATP-målinger er objektiv kontrol."
},

{
question: "Hvad bruges polish til?",
options: [
"Beskytte gulvet",
"Fjerne kalk",
"Desinficere"
],
correct: 0,
feedback: "Korrekt. Polish beskytter gulvet."
},

{
question: "Hvilken farve bruges ofte til køkkenområder?",
options: [
"Grøn",
"Gul",
"Blå"
],
correct: 0,
feedback: "Korrekt. Grøn bruges ofte i køkkenområder."
},

{
question: "Hvad er den vigtigste regel ved valg af kemi?",
options: [
"Bruge den stærkeste",
"Vælge efter opgaven",
"Bruge mest muligt"
],
correct: 1,
feedback: "Korrekt. Kemien skal passe til opgaven."
}

];

function shuffle(array){

for(let i = array.length - 1; i > 0; i--){

const j = Math.floor(
Math.random() * (i + 1)
);

[array[i], array[j]] =
[array[j], array[i]];
}

return array;

}

function updateScore(){

document.getElementById(
"score"
).innerHTML =
score + " point";

}

const shuffledQuestions =
shuffle([...multipleChoiceQuestions]);

const selectedQuestions =
shuffledQuestions.slice(0, 20);

function renderQuestions(){

const container =
document.getElementById(
"multipleChoiceContainer"
);

selectedQuestions.forEach(
(question, index) => {

const card =
document.createElement("div");

card.className =
"question-card";

let optionsHTML = "";

question.options.forEach(
(option, optionIndex) => {

optionsHTML += `
<label class="answer-option">
<input
type="radio"
name="q${index}"
value="${optionIndex}"
>
<span>${option}</span>
</label>
`;

});

card.innerHTML = `

<h3>
Spørgsmål ${index + 1}
</h3>

<p>
${question.question}
</p>

${optionsHTML}

<button
onclick="
checkAnswer(
${index}
)"
>
Tjek svar
</button>

<div
id="feedback-${index}"
class="feedback"
style="display:none;"
>
</div>

`;

container.appendChild(card);

});

}

function checkAnswer(index){

const selected =
document.querySelector(
`input[name="q${index}"]:checked`
);

const feedbackBox =
document.getElementById(
`feedback-${index}`
);

if(!selected){

feedbackBox.style.display =
"block";

feedbackBox.innerHTML =

`<p class="warning">
Vælg et svar først.
</p>`;

return;

}

const answer =
parseInt(selected.value);

const question =
selectedQuestions[index];

if(answer === question.correct){

score++;

updateScore();

feedbackBox.innerHTML =

`
<p class="correct">
✅ Korrekt
</p>

<p>
${question.feedback}
</p>
`;

}else{

feedbackBox.innerHTML =

`
<p class="wrong">
❌ Forkert
</p>

<p>
${question.feedback}
</p>
`;

}

feedbackBox.style.display =
"block";

const radios =
document.querySelectorAll(
`input[name="q${index}"]`
);

radios.forEach(r =>
r.disabled = true
);

}

renderQuestions();
updateScore();

const cases = [

{
title:"Kontortoilet",
question:
"Du skal rengøre et almindeligt kontortoilet. Hvilke værnemidler vælger du og hvorfor?",

answer:
`
✅ Forslag til svar:

Handsker og forklæde.

Toiletter betragtes som urene områder.

Efter rengøringen udføres håndhygiejne.

Visir og heldragt er normalt ikke nødvendigt.

⭐ Ekstra point:

Nævn arbejde fra rent til urent.
`,

feedback:
`
Hvis du nævnte handsker, forklæde og håndhygiejne er du godt på vej.
`
},

{
title:"Kalk i bruseområde",
question:
"Der er meget kalk i et bruseområde. Hvilken kemi vælger du og hvorfor?",

answer:
`
✅ Forslag til svar:

Sur kemi.

Kalk opløses bedst af sure produkter.

⭐ Ekstra point:

Nævn kontakttid og korrekt dosering.
`,

feedback:
`
Hvis du valgte sur kemi er svaret korrekt.
`
},

{
title:"Ukendt gulvtype",
question:
"Du kender ikke gulvtypen. Hvad gør du?",

answer:
`
✅ Forslag til svar:

Undersøg gulvtypen først.

Læs producentens anvisninger.

Vælg en skånsom metode indtil gulvtypen er identificeret.

⭐ Ekstra point:

Nævn porøse og uporøse overflader.
`,

feedback:
`
Et vigtigt eksamenssvar er aldrig at gætte på gulvtypen.
`
},

{
title:"Opkast",
question:
"Du finder opkast på et toilet. Hvad gør du?",

answer:
`
✅ Forslag til svar:

Handsker.

Forklæde.

Rengør området.

Desinficer efterfølgende hvis proceduren kræver det.

⭐ Ekstra point:

Nævn risiko for smitte.
`
},

{
title:"Linoleum",
question:
"Du skal rengøre et linoleumsgulv. Hvad skal du være opmærksom på?",

answer:
`
✅ Forslag til svar:

Undgå for meget vand.

Undgå unødigt stærk kemi.

Benyt egnede rengøringsmidler.

⭐ Ekstra point:

Nævn at linoleum er relativt porøst.
`
},

{
title:"Polish",
question:
"Du skal lægge ny polish. Hvorfor er neutralisering vigtig?",

answer:
`
✅ Forslag til svar:

Neutralisering sikrer at polish kan binde korrekt.

Hvis gulvet ikke neutraliseres kan der opstå:

• Bobler
• Fiskeøjne
• Dårlig vedhæftning
`
},

{
title:"Farvekoder",
question:
"Hvorfor anvender man farvekoder?",

answer:
`
✅ Forslag til svar:

For at undgå krydssmitte.

Rengøringsudstyr holdes adskilt mellem områder.
`
},

{
title:"Fugtig rengøring",
question:
"Hvornår vælger du fugtig rengøring?",

answer:
`
✅ Forslag til svar:

Ved daglig rengøring.

Når tør rengøring ikke er nok.

Når store mængder vand ikke er nødvendigt.
`
},

{
title:"Virus",
question:
"Hvad er forskellen på virus og bakterier?",

answer:
`
✅ Forslag til svar:

Bakterier er levende encellede organismer.

Virus skal ind i kroppens celler for at formere sig.

Antibiotika virker ikke mod virus.
`
},

{
title:"Objektiv kontrol",
question:
"Hvad er objektiv kontrol?",

answer:
`
✅ Forslag til svar:

Kontrol ved hjælp af målinger eller testudstyr.

Eksempel:
ATP-måling.
`
}

];

const shuffledCases =
shuffle([...cases]);

const selectedCases =
shuffledCases.slice(0,5);

function renderCases(){

const container =
document.getElementById(
"caseContainer"
);

selectedCases.forEach(
(caseItem,index)=>{

const card =
document.createElement("div");

card.className =
"question-card";

card.innerHTML = `

<h3>
📋 Case ${index+1}
</h3>

<h4>
${caseItem.title}
</h4>

<p>
${caseItem.question}
</p>

<textarea
class="reflection-box"
id="case-answer-${index}"
placeholder="
Skriv dit svar her...
">
</textarea>

<button
onclick=
"showCaseSolution(${index})"
>
Sammenlign med løsningsforslag
</button>

<div
id="case-feedback-${index}"
class="answer-box"
style="display:none;"
>
</div>

`;

container.appendChild(card);

});

}


renderCases();

const keywords = {

0 : [
"handsker",
"forklæde",
"håndhygiejne"
],

1 : [
"sur",
"kalk",
"kontakttid"
],

2 : [
"undersøg",
"gulvtype",
"anvisning"
],

3 : [
"handsker",
"forklæde",
"desinfektion"
],

4 : [
"linoleum",
"vand",
"porøs"
],

5 : [
"neutralisering",
"polish",
"fiskeøjne"
],

6 : [
"krydssmitte",
"farvekoder"
],

7 : [
"fugtig",
"daglig"
],

8 : [
"virus",
"bakterier"
],

9 : [
"objektiv",
"atp"
]

};

function showCaseSolution(index){

const caseItem =
selectedCases[index];

const answerBox =
document.getElementById(
`case-answer-${index}`
);

const userText =
answerBox.value.toLowerCase();

const feedbackBox =
document.getElementById(
`case-feedback-${index}`
);

let found = [];

let missing = [];

if(keywords[index]){

keywords[index].forEach(word=>{

if(userText.includes(word)){

found.push(word);

}else{

missing.push(word);

}

});

}

let resultHTML = "";

if(found.length >= 3){

resultHTML +=

`
<p class="correct">
✅ Stærkt svar
</p>

<p>
Du har nævnt flere af de vigtigste faglige punkter.
</p>
`;

}else if(found.length >= 1){

resultHTML +=

`
<p class="warning">
🟡 Delvist korrekt
</p>

<p>
Du er på rette vej, men mangler nogle vigtige punkter.
</p>
`;

}else{

resultHTML +=

`
<p class="wrong">
❌ Der mangler flere faglige begrundelser.
</p>
`;
}

resultHTML +=

`
<h4>
✅ Du nævnte:
</h4>

<ul>
`;

found.forEach(word=>{

resultHTML +=

`
<li>${word}</li>
`;

});

resultHTML +=

`
</ul>

<h4>
⚠ Du kunne også have nævnt:
</h4>

<ul>
`;

missing.forEach(word=>{

resultHTML +=

`
<li>${word}</li>
`;

});

resultHTML +=

`
</ul>

<hr>

<h4>
📚 Løsningsforslag
</h4>

<p>
${caseItem.answer}
</p>

<hr>

<p>
${caseItem.feedback}
</p>

<p class="warning">

🎓 Til eksamen:

Forklar altid:

• Hvad du gør

• Hvorfor du gør det

• Hvilke værnemidler du vælger

• Hvilken metode du vælger

• Hvilken kemi du vælger

</p>
`;

feedbackBox.style.display =
"block";

feedbackBox.innerHTML =
resultHTML;

}

