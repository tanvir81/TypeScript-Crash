let sub: number | string = "10M";

let ApiRequestStatus: "success" | "error" | "pending" = "pending";

ApiRequestStatus = "success";

let airLineSeat: "window" | "aisle" | "middle" = "window";

airLineSeat = "window";

const orders = ["12", "20", "28", "42"];
let currentorder: string | undefined;

for (let order of orders) {
  if (order === "28") {
    currentorder = order;
    break;
  }
}

console.log(currentorder);
