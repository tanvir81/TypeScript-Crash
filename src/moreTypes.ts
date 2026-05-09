let response: any = "35";

let numaricLenght: number = (response as string).length;

type Book = {
  name: string;
};

let bookString: string = '{"name": "great getsby"}';
let bookObject: Book = JSON.parse(bookString) as Book;

let valu: any;
valu = "hello world";
valu = 42;
valu = [1, 2, 3];
valu.toUpperCase(); // No error, but will cause a runtime error if valu is not a string

let newValue: unknown;
newValue = "hello world";
newValue = 42;
newValue = [1, 2, 3];
if (typeof newValue === "string") {
  newValue.toUpperCase(); // No error, and safe to call toUpperCase
}

type Role = "admin" | "user" | "guest";
function getPermissions(role: Role): void {
  if (role === "admin") {
    console.log("Admin has all permissions");
    return;
  }
  if (role === "user") {
    console.log("User has limited permissions");
    return;
  }
  role;
}

function neverReturns(): never {
  while (true) {}
}
