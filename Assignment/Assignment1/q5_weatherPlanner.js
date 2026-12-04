"use strict";

// ============================================================
// Q5 – Weather Activity Planner
// Run: node q5_weatherPlanner.js
// ============================================================

// Test values (change these to try other weather)
const temperature = 30;   // in °C
const isRaining = false;
const windSpeed = 12;     // in km/h

// Returns advice for the given weather. The order of the checks matters:
// rain is checked first, so it beats every other condition.
function getActivityAdvice(temp, raining, wind) {
  if (raining) {
    return "Stay indoors with hot coffee.";
  } else if (temp > 35) {
    return "Go swimming.";
  } else if (temp < 15 && wind > 20) {
    // && -> BOTH cold AND windy must be true
    return "Too cold and windy — stay home.";
  } else {
    return "Perfect day for a walk.";
  }
}

// Extra safety note using || -> ONE of the conditions is enough
function getWarning(temp, wind) {
  if (temp > 45 || temp < 0 || wind > 60) {
    return "⚠ Extreme weather alert!";
  }
  return "";
}

console.log("===== Q5: Weather Activity Planner =====");
console.log(`Temperature: ${temperature}°C, Raining: ${isRaining}, Wind: ${windSpeed} km/h`);
console.log(`Advice: ${getActivityAdvice(temperature, isRaining, windSpeed)}`);

// Test every branch
console.log("\n--- All scenarios ---");
const scenarios = [
  { temp: 25, raining: true, wind: 10 },   // raining
  { temp: 38, raining: false, wind: 5 },   // hot
  { temp: 10, raining: false, wind: 25 },  // cold AND windy
  { temp: 10, raining: false, wind: 5 },   // cold but calm  -> walk
  { temp: 28, raining: false, wind: 30 },  // windy but warm -> walk
  { temp: 40, raining: true, wind: 10 },   // rain beats heat
  { temp: -5, raining: false, wind: 70 }   // extreme
];

for (const scenario of scenarios) {
  const warning = getWarning(scenario.temp, scenario.wind);
  console.log(
    `${scenario.temp}°C | rain: ${String(scenario.raining).padEnd(5)} | wind: ${String(scenario.wind).padStart(2)} -> ` +
    `${getActivityAdvice(scenario.temp, scenario.raining, scenario.wind)} ${warning}`
  );
}
