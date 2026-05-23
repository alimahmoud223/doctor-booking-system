
// ================= Global Variables =================
var allDoctors = [];
var container = document.getElementById("doctorsContainer");
var searchInput = document.getElementById("search");

// ================= AJAX - Get Doctors =================
var xhr = new XMLHttpRequest();
xhr.open("GET", "https://randomuser.me/api/?results=30");

xhr.onreadystatechange = function () {
    if (xhr.readyState === 4 && xhr.status === 200) {
        var response = JSON.parse(xhr.responseText);

        allDoctors = response.results;

        displayDoctors(allDoctors);
    }
};

xhr.send();

// ================= Display Doctors =================
function displayDoctors(doctors) {
    container.innerHTML = "";

    for (var i = 0; i < doctors.length; i++) {
        container.innerHTML += `
            <div class="card">

              
                <img 
                  src="${doctors[i].picture.large}" 
                  class="doctor-img"
                  onclick='goToDetails(${JSON.stringify(doctors[i])})'
                >

                <h3>Dr. ${doctors[i].name.first} ${doctors[i].name.last}</h3>
                <p>${doctors[i].location.city}, ${doctors[i].location.country}</p>

                <div class="action">
                    <button class="book" onclick='addToAppointments(${JSON.stringify(doctors[i])})'>
                    Book
                    </button>


                    <button class="fav">Favorite</button>
                </div>

            </div>
        `;
    }
}



function addToAppointments(doctor){
    var appointment = JSON.parse(localStorage.getItem("appointments")) || [];

    var exists = false;
    for (var i = 0; i < appointment.length; i++) {
        if (appointment[i].login.uuid === doctor.login.uuid) {
            exists = true;
            break;
        }
    }

    if(!exists){
        appointment.push(doctor);
        localStorage.setItem("appointments", JSON.stringify(appointment));
        updateappointmentCount();
        alert(`Dr. ${doctor.name.first} added to appointments`);
    } else {
        alert("This doctor is already in your appointments");
    }
}

function updateappointmentCount(){
    var buttons = document.querySelectorAll(".bookbtnn");
    var appointment = JSON.parse(localStorage.getItem("appointments")) || [];
    buttons.forEach(function (btn) {
        btn.innerText = `Book appointments(${appointment.length})`;
    });
}


function goToDetails(doctor) {
    localStorage.setItem("selectedDoctor", JSON.stringify(doctor));
    window.location.href = "doctor-details.html";
}


if (searchInput) {
    searchInput.onkeyup = function () {
        var value = searchInput.value.toLowerCase();

        var filteredDoctors = allDoctors.filter(function (doctor) {
            var fullName =
                doctor.name.first.toLowerCase() + " " +
                doctor.name.last.toLowerCase();

            return fullName.includes(value);
        });

        displayDoctors(filteredDoctors);
    };
}



var appointment = JSON.parse(localStorage.getItem("appointments")) || [];

function updateappointmenttCount() {
    var btn = document.querySelector(".book");
    if(btn){
        btn.innerText = `Book Appointment (${appointment.length})`;
    }
}

updateappointmentCount();

document.querySelector(".book").onclick = function() {
    if(allDoctors.length > 0){
        var doctor = allDoctors[0]; 
    var exists = false;
    for (var i = 0; i < appointment.length; i++) {
    if (appointment[i].login.uuid === doctor.login.uuid) {
    exists = true;
    break;
    }
}
        if(!exists){
            cart.push(doctor);
            localStorage.setItem("appointments", JSON.stringify(appointment));
            updateappointmentCount();
            alert(`Dr. ${doctor.name.first} added to appointments`);
        } else {
            alert("This doctor is already in your appointments");
        }
    }
};

function openPage() {
    window.location.href = "appointments.html";
    }