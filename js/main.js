/**
 * Lägg till din JavaScript-kod här under.
 * 
 */
document.addEventListener("DOMContentLoaded", () => {
  const nameInput = document.getElementById("fullname");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const fontSelect = document.getElementById("font");

  const previewName = document.getElementById("previewfullname");
  const previewEmail = document.getElementById("previewemail");
  const previewPhone = document.getElementById("previewphone");

  const errorList = document.getElementById("errorlist");
  const generateBtn = document.getElementById("generate");
  const clearBtn = document.getElementById("clear");
  const historySection = document.getElementById("history");

  console.log("JavaScript laddas!");

  // Visa sparad historik när sidan laddas
  showHistory();

  // --- GENERERA VISITKORT ---
  generateBtn.addEventListener("click", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const font = fontSelect.value;
    let errors = [];

    if (name === "") errors.push("Du måste skriva ett namn.");
    if (email === "" || !email.includes("@")) errors.push("Ogiltig e-postadress.");
    if (phone === "" || !/^[0-9+\s-]+$/.test(phone)) errors.push("Ogiltigt telefonnummer.");

    errorList.innerHTML = "";

    if (errors.length > 0) {
      errors.forEach(err => {
        const li = document.createElement("li");
        li.textContent = err;
        errorList.appendChild(li);
      });
      return;
    }

    // Uppdatera kortet
    previewName.textContent = name;
    previewEmail.textContent = email;
    previewPhone.textContent = phone;
    previewName.style.fontFamily = font;
    previewEmail.style.fontFamily = font;
    previewPhone.style.fontFamily = font;

    // --- SPARA I LOCALSTORAGE ---
    const cardData = { name, email, phone, font };
    localStorage.setItem("studentCard", JSON.stringify(cardData));

    // Uppdatera historik
    showHistory();
  });

  // --- RENSKNAPP ---
  clearBtn.addEventListener("click", (event) => {
    event.preventDefault();
    nameInput.value = "";
    emailInput.value = "";
    phoneInput.value = "";
    errorList.innerHTML = "";

    previewName.textContent = "Namn";
    previewEmail.textContent = "E-post";
    previewPhone.textContent = "Telefon";
  });

  // --- VISA HISTORIK ---
  function showHistory() {
    const saved = localStorage.getItem("studentCard");
    if (!saved) {
      historySection.innerHTML = "<h3>Historik</h3><p>Ingen sparad historik ännu.</p>";
      return;
    }

    const { name, email, phone, font } = JSON.parse(saved);

    historySection.innerHTML = `
      <h3>Historik</h3>
      <div class="card" style="font-family:${font}">
        <h4>Tidigare inmatning</h4>
        <p><strong>${name}</strong></p>
        <p>${email}</p>
        <p>${phone}</p>
        <button id="clearHistory">Rensa historik</button>
      </div>
    `;

    // --- RENSAR HISTORIK ---
    document.getElementById("clearHistory").addEventListener("click", () => {
      localStorage.removeItem("studentCard");
      showHistory();
    });
  }
});

