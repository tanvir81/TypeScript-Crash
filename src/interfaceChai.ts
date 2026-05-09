interface Chai {
  flavour: string;
  price: number;
  milk?: boolean;
}

const masala: Chai = {
  flavour: "ginger",
  price: 20,
  milk: false,
};

interface Shop {
  readonly id: number;
  name: string;
}

const s: Shop = { id: 1, name: "tea Shop" };
//s.id = 2;

interface DiscountCalculator {
  (price: number): number;
}

const apply50: DiscountCalculator = (p) => p * 0.5;

interface TeaMachine {
  start(): void;
  stop(): void;
}

const machine: TeaMachine = {
  start() {
    console.log("start");
  },
  stop() {
    console.log("stop");
  },
};

interface ChaiRatings {
  [flavor: string]: number;
}

const ratings: ChaiRatings = {
  masala: 4.5,
  ginger: 5,
};

interface User {
  name: string;
}

interface User {
  age: number;
}

const u: User = {
  name: "tanvir",
  age: 42,
};

interface A {
  a: string;
}
interface B {
  a: string;
}

interface C extends A, B {}
