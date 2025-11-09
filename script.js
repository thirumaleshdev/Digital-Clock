const clock = document.getElementById("clock");

function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  // add AM/PM format
  let period = "AM";
  if (hours >= 12) {
    period = "PM";
    if (hours > 12) hours -= 12;
  }

 const clock = document.getElementById("clock");

function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  // add AM/PM format
  let period = "AM";
  if (hours >= 12) {
    period = "PM";
    if (hours > 12) hours -= 12;
  }

  // add leading zeros if single digit
  hours = hours.toString().padStart(2, "0");
  minutes = minutes.toString().padStart(2, "0");
  seconds = seconds.toString().padStart(2, "0");

  clock.textContent = `${hours}:${minutes}:${seconds} ${period}`;
}

// run immediately once, then every second
updateClock();
setInterval(updateClock, 1000);

}

// run immediately once, then every second
updateClock();
setInterval(updateClock, 1000);
