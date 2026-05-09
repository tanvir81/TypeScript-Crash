function makeTea(type: string, cups: number) {
  console.log(`makeing ${cups} cups of ${type}`);
}

makeTea("milk Tea", 2);

function getTeaPrice(): number {
  return 35;
}

function logTea(): void {
  console.log("tea is ready");
}

// function orderTea(type?: string) {

// }

function orderChai(type: string = "Masala") {}

function createChai(order: {
  type: string;
  sugar: number;
  size: "small" | "large";
}): number {
  return 4;
}
