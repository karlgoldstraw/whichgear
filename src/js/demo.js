// The gear display in the page header. It follows the same rule as the app:
// on the big chainring, the three biggest sprockets are cross-chained.
// The demo stays on the 50 tooth chainring of a 50/34 chainset, with a
// 12-speed 11-34 cassette. Without this script the page shows a still picture.
(function () {
  const ring = 50;
  const sprockets = [34, 30, 27, 24, 21, 19, 17, 15, 14, 13, 12, 11];
  let rear = 6; // index into sprockets, counted from the biggest

  const byId = (id) => document.getElementById(id);
  const controls = byId("controls");
  if (!controls) return;

  const rearBars = document.querySelectorAll("[data-sprocket]");
  const warning = byId("warning");
  const spoken = byId("spoken");

  function crossChained() {
    return rear <= 2;
  }

  function draw() {
    byId("rear-number").textContent = sprockets[rear];
    rearBars.forEach((bar, i) => bar.classList.toggle("is-on", i === rear));
    warning.hidden = !crossChained();
    byId("demo").classList.toggle("is-crossed", crossChained());
  }

  // Said to screen reader users, in words close to those the app speaks.
  function say(prefix) {
    const gears = "Front " + ring + ", rear " + sprockets[rear] + ".";
    spoken.textContent = (prefix ? prefix + " " : "") + (crossChained() ? "Cross-chaining. " : "") + gears;
  }

  // On this page, Change up moves the selection left, to a bigger sprocket.
  byId("up").addEventListener("click", function () {
    if (rear === 0) return say("Already on the biggest sprocket.");
    rear -= 1;
    draw();
    say();
  });
  // Change down moves the selection right, to a smaller sprocket.
  byId("down").addEventListener("click", function () {
    if (rear === sprockets.length - 1) return say("Already on the smallest sprocket.");
    rear += 1;
    draw();
    say();
  });

  controls.hidden = false;
  byId("demo-note").textContent =
    "Use the buttons to shift. Keep changing up to see the cross-chaining warning.";
  draw();
})();
