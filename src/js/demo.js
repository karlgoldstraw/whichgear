// The gear display in the page header. It follows the same rules as the app:
// a 50/34 chainset, a 12-speed 11-34 cassette, and a cross-chaining warning on
// the big ring with the three biggest sprockets or the small ring with the
// three smallest. Without this script the page shows a still picture instead.
(function () {
  const rings = [34, 50];
  const sprockets = [34, 30, 27, 24, 21, 19, 17, 15, 14, 13, 12, 11];
  let front = 1; // index into rings
  let rear = 6; // index into sprockets, counted from the biggest

  const byId = (id) => document.getElementById(id);
  const controls = byId("controls");
  if (!controls) return;

  const frontBars = document.querySelectorAll("[data-ring]");
  const rearBars = document.querySelectorAll("[data-sprocket]");
  const warning = byId("warning");
  const spoken = byId("spoken");

  function crossChained() {
    return (front === 1 && rear <= 2) || (front === 0 && rear >= sprockets.length - 3);
  }

  function draw() {
    byId("front-number").textContent = rings[front];
    byId("rear-number").textContent = sprockets[rear];
    frontBars.forEach((bar, i) => bar.classList.toggle("is-on", i === front));
    rearBars.forEach((bar, i) => {
      bar.classList.toggle("is-on", i === rear);
      bar.classList.toggle("is-zone", front === 1 ? i <= 2 : i >= sprockets.length - 3);
    });
    const crossed = crossChained();
    warning.hidden = !crossed;
    byId("demo").classList.toggle("is-crossed", crossed);
    byId("advice").textContent = front === 1 ? "Change down." : "Change up.";
  }

  // Said to screen reader users in the words the app itself speaks.
  function say(prefix) {
    const gears = "Front " + rings[front] + ", rear " + sprockets[rear] + ".";
    const text = crossChained()
      ? "Cross-chaining. " + gears + (front === 1 ? " Change down." : " Change up.")
      : gears;
    spoken.textContent = (prefix ? prefix + " " : "") + text;
  }

  byId("easier").addEventListener("click", function () {
    if (rear === 0) return say("Already on the biggest sprocket.");
    rear -= 1;
    draw();
    say();
  });
  byId("harder").addEventListener("click", function () {
    if (rear === sprockets.length - 1) return say("Already on the smallest sprocket.");
    rear += 1;
    draw();
    say();
  });
  byId("ring").addEventListener("click", function () {
    front = front === 1 ? 0 : 1;
    draw();
    say();
  });

  controls.hidden = false;
  byId("demo-note").textContent =
    "Use the buttons to shift. Try the big chainring with the biggest sprockets to see the cross-chaining warning.";
  draw();
})();
