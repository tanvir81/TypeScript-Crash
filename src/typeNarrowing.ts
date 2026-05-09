function getChai(kind: string | number) {
  if (typeof kind === "string") {
    return `Making ${kind} chai`;
  }
  return `Order: ${kind} `;
}

function serveChai(msg?: string) {
  if (msg) {
    return `Serving ${msg}`;
  }
  return `serving default masala chai ${msg}`;
}

function orderChai(size: "small" | "medium" | "large" | number) {
  if (size === "small") {
    return "Ordering small chai";
  }
  if (size === "medium" || size === "large") {
    return "make extera chai";
  }
  return `Ordering ${size} chai`;
}

class GreenTea {
  serve() {
    return "Serving green tea";
  }
}
class BlackTea {
  serve() {
    return "Serving black tea";
  }
}

function serve(chai: GreenTea | BlackTea) {
  if (chai instanceof GreenTea) {
    return chai.serve();
  }
}

type chaiOrder = {
  type: string;
  sugar: number;
};

function isChaiOrder(obj: any): obj is chaiOrder {
  return (
    typeof obj === "object" &&
    obj !== null &&
    typeof obj.type === "string" &&
    typeof obj.sugar === "number"
  );
}

function serveOrder(item: chaiOrder | string) {
  if (isChaiOrder(item)) {
    return `Serving ${item.type} chai with ${item.sugar} spoons of sugar`;
  }
  return `Serving ${item} chai`;
}

type MashalaChai = {
  type: "masala";
  spiceLevel: number;
};
type GingerChai = {
  type: "ginger";
  amount: number;
};
type ElaichiChai = {
  type: "elaichi";
  aroma: number;
};

type Chai = MashalaChai | GingerChai | ElaichiChai;

function makeChai(order: Chai) {
  switch (order.type) {
    case "masala":
      return `Masala chai`;
      break;
    case "ginger":
      return `Ginger chai`;
      break;
    case "elaichi":
      return `Elaichi chai`;
      break;
  }
}

function brew(order: MashalaChai | GingerChai | ElaichiChai) {
  if ("spicelevel" in order) {
  }
}
