let drink = "coffee";
let cups = Math.random() > 0.5 ? 10 : 5;

let channelName = "TypeScript-crash-Course";

let coffeeType = "Latte";
coffeeType = "Cappuccino";

let coffeeOrder: number = 2;

// Annotation type when we have to tell the type of variable but we don't have the value at the moment of declaration

let isCoffeeReady: boolean = true;

let coffeeSize: "small" | "medium" | "large" = "medium";

//inference when we declare and initialize a variable at the same time, TypeScript can infer the type of the variable based on the value we assign to it

let tea = "green tea";
let teaSize = "large";
