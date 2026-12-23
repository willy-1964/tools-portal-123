(function () {
  const SPEED_OF_LIGHT = 299792458; // metres per second
  const HERTZ_PER_UNIT = { kHz: 1e3, MHz: 1e6, GHz: 1e9 };
  const MIN_HERTZ = 3e3;
  const MAX_HERTZ = 300e9;

  // Each entry covers wavelengths below the given number of metres.
  const COMPARISONS = [
    [0.0025, "about the thickness of a coin"],
    [0.0045, "about the length of a sesame seed"],
    [0.009, "about the length of a grain of rice"],
    [0.02, "about the width of a finger"],
    [0.04, "about the width of a large coin"],
    [0.07, "about the length of your little finger"],
    [0.1, "about the width of your palm"],
    [0.2, "about the length of a pen"],
    [0.45, "about the length of a school ruler"],
    [0.8, "about the length of your arm"],
    [1.4, "about the length of a guitar"],
    [2.4, "about the height of a door"],
    [4, "about the length of a small car"],
    [8, "about the height of a giraffe"],
    [18, "about the length of a bus"],
    [35, "about the length of a tennis court"],
    [75, "about the length of an Olympic swimming pool"],
    [200, "about the length of a football pitch"],
    [600, "about the height of the Eiffel Tower"],
    [2000, "about as far as a 15-minute walk"],
    [10000, "about as far as an hour's walk"],
    [35000, "about the length of a half marathon"],
    [Infinity, "about as far as an hour's drive"],
  ];

  // Every id in this tool starts with "wavelength-", so tools cannot clash.
  const byId = (id) => document.getElementById("wavelength-" + id);
  const input = byId("frequency");
  const unit = byId("unit");

  function formatNumber(value, digits) {
    return value.toLocaleString("en-GB", { maximumSignificantDigits: digits });
  }

  function formatLength(metres) {
    // Round first, so 999.9 m becomes 1.00 km rather than 1000 m.
    const rounded = Number(metres.toPrecision(3));
    if (rounded >= 1000) return (rounded / 1000).toPrecision(3) + " km";
    if (rounded >= 1) return rounded.toPrecision(3) + " m";
    if (rounded >= 0.01) return (rounded * 100).toPrecision(3) + " cm";
    return (rounded * 1000).toPrecision(3) + " mm";
  }

  // Returns { hertz } or { error }.
  function readFrequency() {
    const text = input.value.trim();
    if (text === "") return { error: "Type a frequency to see the answer." };
    if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(text)) {
      return { error: "Type a plain number, such as 2.4, without letters or commas." };
    }
    const value = Number(text);
    if (value <= 0) return { error: "The frequency must be more than zero." };

    // Tidy tiny decimal errors so the exact ends of the range are accepted.
    const hertz = Number((value * HERTZ_PER_UNIT[unit.value]).toPrecision(14));
    if (hertz < MIN_HERTZ) return { error: "That is too low. The lowest frequency here is 3 kHz." };
    if (hertz > MAX_HERTZ) return { error: "That is too high. The highest frequency here is 300 GHz." };
    return { hertz };
  }

  function update() {
    const { hertz, error } = readFrequency();
    byId("error").textContent = error || "";
    input.setAttribute("aria-invalid", String(Boolean(error)));
    byId("sentence").hidden = Boolean(error);
    byId("result").hidden = Boolean(error);
    byId("steps").hidden = Boolean(error);
    if (error) return;

    const metres = SPEED_OF_LIGHT / hertz;
    const length = formatLength(metres);
    const hertzText = formatNumber(hertz, 14);
    const metresText = formatNumber(metres, 6);

    byId("answer").textContent = length;
    byId("comparison").textContent = "That is " + COMPARISONS.find(([limit]) => metres < limit)[1] + ".";
    byId("step-hertz").textContent =
      `${formatNumber(Number(input.value), 14)} ${unit.value} × ${formatNumber(HERTZ_PER_UNIT[unit.value], 14)} = ${hertzText} Hz`;
    byId("step-divide").textContent =
      `${formatNumber(SPEED_OF_LIGHT, 14)} ÷ ${hertzText} ≈ ${metresText} m`;
    byId("step-round").textContent = `${metresText} m ≈ ${length}`;
  }

  input.addEventListener("input", update);
  unit.addEventListener("change", update);
  byId("calculator").querySelectorAll(".examples button").forEach(function (button) {
    button.addEventListener("click", function () {
      input.value = button.dataset.value;
      unit.value = button.dataset.unit;
      update();
    });
  });

  // Runs on load and after the Back button, when browsers may refill the boxes.
  window.addEventListener("pageshow", update);
  update();
})();
