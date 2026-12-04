// Q2. String Manipulation Report

// Product name may contain extra spaces and mixed letter case.
const productName = " wireless headphones PRO ";

// Remove extra spaces at the beginning and end.
const trimmedName = productName.trim();

// Convert to lowercase, then capitalize the first letter of each word.
const capitalizedName = trimmedName
    .toLowerCase()
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

// Replace "Pro" with the requested product label.
const cleanedTitle = capitalizedName.replace("Pro", "Pro Edition");

// Display the cleaned title and its character length.
console.log("Cleaned title:", cleanedTitle);
console.log("Title length:", cleanedTitle.length);
