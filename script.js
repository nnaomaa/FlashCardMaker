const terms = [];

function saveTerm() {
    const term = document.getElementById("tName").value.trim();
    const definition = document.getElementById("defName").value.trim();

let obj ={
    term: term,
    definition:definition
};
terms.push(obj);

document.getElementById("tName").value = "";
document.getElementById("defName").value = "";
}

function generateFlashcards() {
    if (terms.length === 0){
        document.getElementById("message").innerHTML = "Add at least 1 term first."
    }else {
        let html = "";

    for (let i = 0; i < terms.length; i++) {
        html += `
        <div class="flashcard" onclick="flipCard(${i})">
            <div class="flashcard-inner" id="card${i}">
                <div class="front">${terms[i].term}</div>
                    <div class="back">${terms[i].definition}</div>
            </div>
        </div>
        `;
    }
    document.getElementById("grid").innerHTML = html;
    }
}

function flipCard(index) {
    let card = document.getElementById("card" + index);

    if (card.style.transform === "rotateY(180deg)"){
        card.style.transform = "rotateY(0deg)";
    }
    else{
         card.style.transform = "rotateY(180deg)";
    }
}

function clearAll() {
terms.length = 0;
document.getElementById("grid").innerHTML = "";
}