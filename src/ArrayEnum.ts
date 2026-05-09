const chaiFlavours: string[] = ["Mashla", "Adrak"];
const chaiPrice: number[] = [10, 15];
const rating: Array<number> = [4.5, 5.0];

type Chai = {
  name: string;
  price: number;
};

const menu: Chai[] = [
  { name: "Masala", price: 15 },
  { name: "Adrak", price: 20 },
];

const cities: readonly string[] = ["Delhi", "Jaipur"];

const table: number[][] = [
  [1, 2, 3],
  [4, 5, 6],
];

// Tuple
let chaiTuple: [string, number];
chaiTuple = ["Mashla", 20];
//chaiTuple = [20, "Mashla"]; //not allowed

let userInfo: [string, number, boolean?];
userInfo = ["tanvir", 10];
userInfo = ["khan", 20, true];

const location: readonly [number, number] = [28.66, 32.22];
const chaiItems: [name: string, price: number] = ["mashala", 25];

// Enums
enum CupSize {
  LARGE,
  MEDIUM,
  SMALL,
}

const size = CupSize.MEDIUM;

enum Status {
  PENDING = 100,
  SERVED, // 101
  CANCELLED, // 102
}

enum ChaiType {
  MASALA = "masala",
  GINGER = "ginger",
}

function makeChai(type: ChaiType) {
  console.log(`making: ${type}`);
}

makeChai(ChaiType.MASALA);

const enum Sugars {
  LOW = 1,
  MEDIUM = 2,
  HIGH = 3,
}

const s = Sugars.LOW;
