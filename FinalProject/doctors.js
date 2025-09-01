const doctors = [
  {name:"Dr. Sarah Johnson", speciality:"Cardiologist", img:"doc1.jpg", disponibility:"Mon - Thu (9am - 3pm)", phone:"(555) 123-1001", email:"sarah.johnson@primecare.com"},
  {name:"Dr. Mark Smith", speciality:"Pediatrician", img:"doc3.jpg", disponibility:"Tue - Fri (10am - 4pm)", phone:"(555) 123-1002", email:"mark.smith@primecare.com"},
  {name:"Dr. Amira Khaled", speciality:"Dermatologist", img:"doc2.png", disponibility:"Mon - Wed (8am - 1pm)", phone:"(555) 123-1003", email:"amira.khaled@primecare.com"},
  {name:"Dr. John Miller", speciality:"Neurologist", img:"doc7.jpg", disponibility:"Mon - Fri (9am - 2pm)", phone:"(555) 123-1004", email:"john.miller@primecare.com"},
  {name:"Dr. Laura Brown", speciality:"Gynecologist", img:"doc6.png", disponibility:"Tue - Sat (11am - 5pm)", phone:"(555) 123-1005", email:"laura.brown@primecare.com"},
  {name:"Dr. Ahmed Ali", speciality:"Orthopedic", img:"doc5.png", disponibility:"Mon - Fri (9am - 1pm)", phone:"(555) 123-1006", email:"ahmed.ali@primecare.com"},
  {name:"Dr. Emily Davis", speciality:"Psychiatrist", img:"doc4.png", disponibility:"Wed - Sat (12pm - 6pm)", phone:"(555) 123-1007", email:"emily.davis@primecare.com"},
  {name:"Dr. Michael Wilson", speciality:"ENT Specialist", img:"doc9.png", disponibility:"Mon - Thu (10am - 3pm)", phone:"(555) 123-1008", email:"michael.wilson@primecare.com"},
  {name:"Dr. Sophia Lee", speciality:"Ophthalmologist", img:"doc15.png", disponibility:"Mon - Fri (9am - 4pm)", phone:"(555) 123-1009", email:"sophia.lee@primecare.com"},
  {name:"Dr. David Kim", speciality:"Oncologist", img:"doc10.png", disponibility:"Tue - Fri (8am - 2pm)", phone:"(555) 123-1010", email:"david.kim@primecare.com"},
  {name:"Dr. Olivia Garcia", speciality:"Endocrinologist", img:"doc12.png", disponibility:"Mon - Thu (10am - 5pm)", phone:"(555) 123-1011", email:"olivia.garcia@primecare.com"},
  {name:"Dr. Robert Martinez", speciality:"Pulmonologist", img:"doc11.png", disponibility:"Tue - Fri (9am - 3pm)", phone:"(555) 123-1012", email:"robert.martinez@primecare.com"},
  {name:"Dr. Hannah Wong", speciality:"Rheumatologist", img:"doc16.png", disponibility:"Mon - Wed (8am - 12pm)", phone:"(555) 123-1013", email:"hannah.wong@primecare.com"},
  {name:"Dr. James Anderson", speciality:"General Surgeon", img:"doc13.jpeg", disponibility:"Mon - Sat (11am - 6pm)", phone:"(555) 123-1014", email:"james.anderson@primecare.com"},
  {name:"Dr. Chloe Rossi", speciality:"Nutritionist", img:"doc14.jpeg", disponibility:"Tue - Fri (10am - 4pm)", phone:"(555) 123-1015", email:"chloe.rossi@primecare.com"}
];


    const grid = document.querySelector("#doctorGrid");
    const popUp = document.querySelector("#doctorModal");
    const popImg = document.querySelector("#modalImg");
    const popName = document.querySelector("#modalName");
    const popSpeciality = document.querySelector("#modalSpeciality");
    const popDisponibility = document.querySelector("#modalDisponibility");
    const popPhone = document.querySelector("#modalPhone");
    const popEmail = document.querySelector("#modalEmail");

    // Render doctors
    function renderDoctors(list) {
      grid.innerHTML = "";
      list.forEach((doc, index) => {
        grid.innerHTML += `
          <div class="doctor-card">
            <img src="${doc.img}" alt="${doc.name}">
            <h3>${doc.name}</h3>
            <p>${doc.speciality}</p>
            <div class="card-buttons">
              <button class="info-btn" onclick="openModal(${index})">Read More</button>
              <a href="form.html"><button class="book-btn">Book Now</button></a>
                <button class="fav-btn" onclick="toggleFavorite(${index}, this)"><i class="fa-regular fa-heart"></i></button>
              
            </div>
          </div>
        `;
      });
    }

    renderDoctors(doctors);

    // Search functionality
    document.querySelector("#searchInput").addEventListener("keyup", function() {
      const value = this.value.toLowerCase();
      const filtered = doctors.filter(doc =>
        doc.name.toLowerCase().includes(value) ||
        doc.speciality.toLowerCase().includes(value)
      );
      renderDoctors(filtered);
    });

    // Modal
    function openModal(index) {
      const doc = doctors[index];
      popUp.style.display = "flex";
      popImg.src = doc.img;
      popName.textContent = doc.name;
      popSpeciality.textContent = doc.speciality;
      popDisponibility.textContent = doc.disponibility;
      popPhone.textContent = doc.phone;
      popEmail.textContent = doc.email;
    }

    function closeModal() {
      popUp.style.display = "none";
    }

    // Close when clicking outside
    window.onclick = function(event) {
      if (event.target === popUp) {
        popUp.style.display = "none";
      }
    }


let favorites = [];

function toggleFavorite(index, btn) {
  if (favorites.includes(index)) {
    favorites = favorites.filter(i => i !== index);
    btn.style.color = "black";
  } else {
    favorites.push(index);
    btn.style.color = "red"; 
   showPopup("Doctor added to your favorites!");
  }
  
  
}


const filterFavsBtn = document.querySelector("#filterFavs");

filterFavsBtn.addEventListener("click", () => {
  if (favorites.length === 0) return; // no favorites yet
  const favDoctors = favorites.map(i => doctors[i]);
  renderDoctors(favDoctors);
});



function showPopup(message) {
  const popup = document.createElement("div");
  popup.className = "popup";
  popup.innerHTML = `
    <div class="popup-content">
      <p>✅ ${message}</p>
    </div>
  `;
  document.body.appendChild(popup);}