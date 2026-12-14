const baseFares = {
    standard: 3,
    business: 5,
    family: 7,
  };
  
  const ratePerKm = 0.5;
  const defaultDistanceKm = 15;
  const expensiveThreshold = 20;
  
  function calculateRideEstimate(selectedVehicle, distanceKm = defaultDistanceKm) {
    const baseFare = baseFares[selectedVehicle] ?? baseFares.standard;
    const parsedDistance = Number(distanceKm);
    const cleanDistance = Number.isFinite(parsedDistance) && parsedDistance > 0
      ? parsedDistance
      : defaultDistanceKm;
  
    const distanceCost = cleanDistance * ratePerKm;
    const total = baseFare + distanceCost;
    const label = total >= expensiveThreshold
      ? "Expensive journey."
      : "Affordable journey.";
  
    console.log("Vehicle:", selectedVehicle || "standard (default)");
    console.log("Distance:", cleanDistance, "km");
    console.log("Total Price:", total.toFixed(2), "EUR");
    console.log(label);
  
    return {
      baseFare,
      cleanDistance,
      distanceCost,
      total,
      label,
    };
  }
  
  const bookingForm = document.getElementById("booking-form");
  const phoneInput = document.getElementById("phone");
  
  if (phoneInput) {
    phoneInput.addEventListener("input", () => {
      phoneInput.value = phoneInput.value.replace(/\D/g, "");
    });
  }
  
  if (bookingForm) {
    bookingForm.addEventListener("submit", function (e) {
      e.preventDefault();
  
      const fullname = document.getElementById("fullname").value.trim();
      const email = document.getElementById("booking-email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const pickup = document.getElementById("pickup").value.trim();
      const destination = document.getElementById("destination").value.trim();
      const date = document.getElementById("date").value;
      const time = document.getElementById("time").value;
      const selectedVehicle = document.getElementById("vehicle").value;
      const passengers = document.getElementById("passengers").value;
  
      const errorFullname = document.getElementById("error-fullname");
      const errorEmail = document.getElementById("error-booking-email");
      const errorPhone = document.getElementById("error-phone");
      const errorPickup = document.getElementById("error-pickup");
      const errorDestination = document.getElementById("error-destination");
      const errorDate = document.getElementById("error-date");
      const errorTime = document.getElementById("error-time");
      const errorVehicle = document.getElementById("error-vehicle");
      const errorPassengers = document.getElementById("error-passengers");
      const successMsg = document.getElementById("booking-success");
  
      errorFullname.textContent = "";
      errorEmail.textContent = "";
      errorPhone.textContent = "";
      errorPickup.textContent = "";
      errorDestination.textContent = "";
      errorDate.textContent = "";
      errorTime.textContent = "";
      errorVehicle.textContent = "";
      errorPassengers.textContent = "";
      successMsg.textContent = "";
  
      let hasErrors = false;
  
      if (!/^[A-Za-zËëÇç ]{3,}$/.test(fullname)) {
        errorFullname.textContent = "Vetëm shkronja dhe hapësira, së paku 3 karaktere.";
        hasErrors = true;
      }
  
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errorEmail.textContent = "Email-i nuk është i vlefshëm.";
        hasErrors = true;
      }
  
      if (!/^(\+?383|0)4[3-9]\d{6}$/.test(phone)) {
        errorPhone.textContent = "Formati: 044123456 ose +38344123456.";
        hasErrors = true;
      }
  
      if (pickup === "") {
        errorPickup.textContent = "Shkruani vendin e nisjes.";
        hasErrors = true;
      }
  
      if (destination === "") {
        errorDestination.textContent = "Shkruani destinacionin.";
        hasErrors = true;
      }
  
      if (date === "") {
        errorDate.textContent = "Zgjidhni datën.";
        hasErrors = true;
      }
  
      if (time === "") {
        errorTime.textContent = "Zgjidhni orën.";
        hasErrors = true;
      }
  
      if (selectedVehicle === "") {
        errorVehicle.textContent = "Zgjidhni një Taxi.";
        hasErrors = true;
      }
  
      if (passengers === "") {
        errorPassengers.textContent = "Zgjidhni numrin e pasagjerëve.";
        hasErrors = true;
      }
  
      if (hasErrors) {
        return;
      }
  
      const estimate = calculateRideEstimate(selectedVehicle, defaultDistanceKm);
  
      successMsg.textContent =
        `Rezervimi u plotësua! Çmimi i vlerësuar (${estimate.cleanDistance} km): ${estimate.total.toFixed(2)} EUR.`;
  
      bookingForm.reset();
    });
  }