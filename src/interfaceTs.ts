type ChaiOrder = {
  type: string;
  suger: number;
  strong: boolean;
};

function makeChai(order: ChaiOrder) {
  console.log(order);
}
function serveChai(order: ChaiOrder) {
  console.log(order);
}

type TeaRecipe = {
  water: number;
  milk: number;
};

class MasalaChai implements TeaRecipe {
  water = 100;
  milk = 30;
}

interface cupSize {
  size: "small" | "medium" | "large";
}

class chai implements cupSize {
  size: "small" | "medium" | "large" = "medium";
}

// type response = { ok: true } | { ok: false };
// class myres implements response {
//   ok: true | false = true;
// }

type TeaType = "black" | "green" | "herbal";
function makeTea(type: TeaType) {
  console.log(`Making ${type} tea`);
}

type BaseChai = { teaLeaves: number };
type Extera = { masala: number };

type MasalaChaiRecipe = BaseChai & Extera;

const cup: MasalaChaiRecipe = {
  teaLeaves: 10,
  masala: 5,
};

type User = {
  usernname: string;
  bio?: string;
};

const u1: User = {
  usernname: "john_doe",
};
const u2: User = {
  usernname: "jane_smith",
  bio: "Software developer",
};

type Config = {
  readonly appName: string;
  version: number;
};

const config: Config = {
  appName: "TeaApp",
  version: 1.0,
};

//config.appName = "NewTeaApp"; // Error: Cannot assign to 'appName' because it is a read-only property.
