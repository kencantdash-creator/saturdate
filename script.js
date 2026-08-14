const CORRECT_PASS = "0304";

// ========================================
// FORMSPREE
// ========================================

const FORMSPREE_URL =
  "https://formspree.io/f/mppalyej";

let selectedDateType = "";


// ========================================
// UNLOCK
// ========================================

function unlock() {

  const value =
    document.getElementById("pass").value;

  if (value === CORRECT_PASS) {

    document
      .getElementById("login")
      .classList.add("hidden");

    document
      .getElementById("gift")
      .classList.remove("hidden");

    hearts();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  } else {

    document
      .getElementById("error")
      .textContent =
      "Not quite... try our special number ♡";

  }
}


// ========================================
// SHOW SECTION
// ========================================

function show(id) {

  const section =
    document.getElementById(id);

  if (!section) {

    console.error(
      "Section not found:",
      id
    );

    return;
  }

  section.classList.remove("hidden");

  setTimeout(() => {

    section.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  }, 50);
}


// ========================================
// CHOOSE DATE TYPE
// ========================================

function chooseDate(date) {

  selectedDateType = date;

  const chosenDate =
    document.getElementById(
      "chosen-date"
    );

  const result =
    document.getElementById(
      "date-result"
    );

  if (!chosenDate || !result) {

    console.error(
      "Date choice elements not found."
    );

    return;
  }

  chosenDate.textContent =
    date + " it is! ♡";

  result.classList.remove(
    "hidden"
  );

  setTimeout(() => {

    result.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

  }, 50);
}


// ========================================
// CONFIRM DATE
// ========================================

async function confirmDate() {

  const dateInput =
    document.getElementById(
      "dateInput"
    );

  const timeInput =
    document.getElementById(
      "timeInput"
    );

  const placeInput =
    document.getElementById(
      "placeInput"
    );

  const confirmation =
    document.getElementById(
      "date-confirmation"
    );

  const finalDate =
    document.getElementById(
      "final-date"
    );

  const finalTime =
    document.getElementById(
      "final-time"
    );

  const finalPlace =
    document.getElementById(
      "final-place"
    );


  // Check elements

  if (
    !dateInput ||
    !timeInput ||
    !placeInput ||
    !confirmation
  ) {

    console.error(
      "Date form elements not found."
    );

    return;
  }


  // Check inputs

  if (
    dateInput.value === "" ||
    timeInput.value === "" ||
    placeInput.value.trim() === ""
  ) {

    alert(
      "Please choose a date, time, and place first. ♡"
    );

    return;
  }


  // ========================================
  // FORMAT DATE
  // ========================================

  const selectedDate =
    new Date(
      dateInput.value +
      "T00:00:00"
    );


  const formattedDate =
    selectedDate.toLocaleDateString(
      "en-US",
      {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      }
    );


  // ========================================
  // FORMAT TIME
  // ========================================

  const [
    hours,
    minutes
  ] =
    timeInput.value.split(":");


  const timeDate =
    new Date();

  timeDate.setHours(
    Number(hours),
    Number(minutes)
  );


  const formattedTime =
    timeDate.toLocaleTimeString(
      "en-US",
      {
        hour: "numeric",
        minute: "2-digit"
      }
    );


  // ========================================
  // GET PLACE
  // ========================================

  const place =
    placeInput.value.trim();


  // ========================================
  // SHOW RESULT ON WEBSITE
  // ========================================

  finalDate.textContent =
    "📅 " + formattedDate;

  finalTime.textContent =
    "⏰ " + formattedTime;

  finalPlace.textContent =
    "📍 " + place;


  confirmation.classList.remove(
    "hidden"
  );


  // ========================================
  // SEND TO FORMSPREE
  // ========================================

  const formData =
    new FormData();


  formData.append(
    "Date Type",
    selectedDateType ||
    "Not selected"
  );


  formData.append(
    "Date",
    formattedDate
  );


  formData.append(
    "Time",
    formattedTime
  );


  formData.append(
    "Place",
    place
  );


  formData.append(
    "_subject",
    "♡ Your Date Has Been Chosen!"
  );


  try {

    const response =
      await fetch(
        FORMSPREE_URL,
        {
          method: "POST",

          body: formData,

          headers: {
            "Accept":
              "application/json"
          }
        }
      );


    if (response.ok) {

      console.log(
        "♡ Date successfully sent to email!"
      );

    } else {

      console.error(
        "Formspree error:",
        await response.text()
      );

      alert(
        "The date was confirmed, but the email could not be sent. Please check your Formspree setup."
      );

    }

  } catch (error) {

    console.error(
      "Formspree connection error:",
      error
    );

    alert(
      "The date was saved on the page, but the email could not be sent."
    );

  }


  // ========================================
  // SCROLL TO CONFIRMATION
  // ========================================

  setTimeout(() => {

    confirmation.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

  }, 100);

}


// ========================================
// FLOATING HEARTS
// ========================================

function hearts() {

  setInterval(() => {

    const heart =
      document.createElement(
        "div"
      );

    heart.className =
      "heart";

    heart.textContent =
      ["♡", "♥", "✦"]
      [
        Math.floor(
          Math.random() * 3
        )
      ];


    heart.style.left =
      Math.random() * 100 +
      "vw";


    heart.style.animationDuration =
      (5 + Math.random() * 5) +
      "s";


    document.body.appendChild(
      heart
    );


    setTimeout(() => {

      heart.remove();

    }, 10000);

  }, 700);

}


// ========================================
// PLAY SONG
// ========================================

function playSong() {

  const song =
    document.getElementById(
      "ourSong"
    );

  if (!song) {

    console.error(
      "Song video not found."
    );

    return;
  }


  song.play().catch(
    error => {

      console.log(
        "The browser requires a user interaction before playback.",
        error
      );

    }
  );

}


// ========================================
// PLAY / PAUSE SONG
// ========================================

function toggleSong() {

  const song =
    document.getElementById(
      "ourSong"
    );

  const button =
    document.getElementById(
      "playButton"
    );


  if (!song || !button) {
    return;
  }


  if (song.paused) {

    song.play();

    button.textContent =
      "❚❚ Pause Our Song";

  } else {

    song.pause();

    button.textContent =
      "▶ Play Our Song ♫";

  }

}


// ========================================
// PAGE LOAD
// ========================================

document.addEventListener(
  "DOMContentLoaded",
  function() {


    // PASSWORD ENTER KEY

    const pass =
      document.getElementById(
        "pass"
      );


    if (pass) {

      pass.addEventListener(
        "keydown",
        function(event) {

          if (
            event.key === "Enter"
          ) {

            unlock();

          }

        }
      );

    }


    // SONG END

    const song =
      document.getElementById(
        "ourSong"
      );


    if (song) {

      song.addEventListener(
        "ended",
        function() {

          const button =
            document.getElementById(
              "playButton"
            );


          if (button) {

            button.textContent =
              "▶ Play Our Song ♫";

          }

        }
      );

    }

  }
);