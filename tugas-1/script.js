// array untuk menyimpan data peserta
const participants = [];

// ambil elemen dari HTML
const form = document.getElementById("registration-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const levelSelect = document.getElementById("level");
const waCheckbox = document.getElementById("join-wa");

const participantsList = document.getElementById("participants-list");

const errorEl = document.getElementById("error-message");
const successEl = document.getElementById("success-message");


// menampilkan peserta
function renderParticipants() {

    participantsList.innerHTML = "";

    for (const p of participants) {

        const li = document.createElement("li");

        li.textContent =
            `${p.name} - ${p.level} ${p.joinWA ? "(Join WA)" : ""}`;

        participantsList.appendChild(li);
    }
}


// menambahkan peserta
function addParticipant(participant) {

    participants.push(participant);

    renderParticipants();
}


// ketika form di submit
form.addEventListener("submit", function(event){

    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const level = levelSelect.value;
    const joinWA = waCheckbox.checked;

    // validasi
    if(!name || !email){
        errorEl.textContent = "Name and email must be filled.";
        successEl.textContent = "";
        return;
    }

    if(!email.includes("@")){
        errorEl.textContent = "Email format is invalid.";
        successEl.textContent = "";
        return;
    }

    errorEl.textContent = "";

    addParticipant({
        name,
        email,
        level,
        joinWA
    });

    form.reset();

    successEl.textContent = "Registration successful!";

    setTimeout(function(){
        successEl.textContent = "";
    },3000);

});


// render pertama
renderParticipants();