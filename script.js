document.getElementById("calcBtn").addEventListener("click", function () {

  let km = parseFloat(document.getElementById("km").value);
  let petrol = parseFloat(document.getElementById("petrol").value);
  let electric = parseFloat(document.getElementById("electric").value);
  let mileage = parseFloat(document.getElementById("mileage").value);

  if (isNaN(km) || isNaN(petrol) || isNaN(electric) || isNaN(mileage)) {
    alert("Please fill all fields 😤");
    return;
  }

  // Petrol calculation
  let petrolDaily = (km / mileage) * petrol;

  // EV calculation (1 unit = 6 km avg)
  let evDaily = (km / 6) * electric;

  let petrolMonthly = petrolDaily * 30;
  let evMonthly = evDaily * 30;

  let savings = petrolMonthly - evMonthly;

  // Show results
  document.getElementById("resultCard").style.display = "block";

  document.getElementById("petrolRes").innerText =
    "⛽ Petrol Monthly: ₹" + petrolMonthly.toFixed(2);

  document.getElementById("evRes").innerText =
    "⚡ EV Monthly: ₹" + evMonthly.toFixed(2);

  document.getElementById("saveRes").innerText =
    "💰 You Save: ₹" + savings.toFixed(2);
});
