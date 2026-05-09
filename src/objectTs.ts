const chai = {
  name: "mashala chai",
  price: 20,
  isHot: true,
};

// {
//   name: string;
//   price: number;
//   isHot: boolean;
// }
let tea: {
  name: string;
  price: number;
  isHot: boolean;
};

tea = {
  name: "ginger",
  price: 25,
  isHot: true,
};

type Tea = {
  name: string;
  price: number;
  ingredients: string[];
};

const adaCha: Tea = {
  name: "AdaCha",
  price: 25,
  ingredients: ["ada", "sugar", "hotwater"],
};

type Cup = { size: string };
let smallCup: Cup = { size: "200ml" };

let bigCup = { size: "500ml", material: "steel" };

smallCup = bigCup;

type Brew = { brewTime: number };
const coffee = { brewTime: 5, beans: "Arabica" };
const chaiBrew: Brew = coffee;

type Item = { name: string; quantity: number };
type Address = { street: string; pin: number };

type Order = {
  id: string;
  items: Item[];
  address: Address;
};

type Chai = {
  name: string;
  price: number;
  isHot: boolean;
};

const updateChai = (updates: Partial<Chai>) => {
  console.log("updateing Chai With", updates);
};

updateChai({ price: 25 });
updateChai({ isHot: false });
updateChai({});

type ChaiOrder = {
  name?: string;
  quantity?: number;
};

const placeOrder = (order: Required<ChaiOrder>) => {
  console.log(order);
};

placeOrder({
  name: "Masala Tea",
  quantity: 2,
});

type tea = {
  name: string;
  price: number;
  isHot: boolean;
};

type BasicInfo = Pick<Tea, "name" | "price">;

const teaInfo: BasicInfo = {
  name: "lemon tea",
  price: 30,
};

type User = {
  id: number;
  name: string;
  email: string;
};

// Create a new type without "email"
type UserWithoutEmail = Omit<User, "email">;

const user: UserWithoutEmail = {
  id: 1,
  name: "Tanvir",
};
