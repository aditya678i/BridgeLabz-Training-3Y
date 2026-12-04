// Q5. Boolean Logic Access System

// Security condition variables.
let isDoorLocked = true;
let isWindowClosed = true;
let isAlarmOn = true;
let isOwnerInside = true;

function checkSecurity() {
    // All four conditions must be true for the home to be secure.
    const isSecure =
        isAlarmOn && isDoorLocked && isWindowClosed && isOwnerInside;

    // Use ! to check the opposite condition as well.
    if (isSecure && !(false)) {
        console.log("Secure");
    } else {
        console.log("Unsafe");
    }
}

// Test 1: all conditions are true.
checkSecurity();

// Test 2: turn the alarm off.
isAlarmOn = false;
checkSecurity(); // Unsafe

// Test 3: turn the alarm on, but open the window.
isAlarmOn = true;
isWindowClosed = false;
checkSecurity(); // Unsafe

// Test 4: close the window and set the owner as outside.
isWindowClosed = true;
isOwnerInside = false;
checkSecurity(); // Unsafe

// Example use of OR (||): at least one of these conditions is true.
console.log("Door locked OR alarm on:", isDoorLocked || isAlarmOn);
