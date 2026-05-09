// class Chai {
//   flavour: string;
//   price: number;

//   // constructor(flavour: string, price: number) {
//   //   this.flavour = flavour;
//   //   this.price = price;
//   // }
//   constructor(flavour: string) {
//     this.flavour = flavour;
//     console.log(this);
//   }
// }

// const masalaChai = new Chai("ginger");
// masalaChai.flavour = "masala";

//public / private modifire
class Chai {
  public flavour: string = "Masala";

  private secretIngrediens: string = "Bit-Salt";

  reveal() {
    return this.secretIngrediens;
  }
}

class Shop {
  protected shopName = "Cahi Corner";
}

class Brench extends Shop {
  getName() {
    return this.shopName; //ok
  }
}

class Walet {
  #balance = 100;

  getBalance() {
    return this.#balance;
  }
}

const w = new Walet();

class Cup {
  readonly capacity: number = 250;

  constructor(capacity: number) {
    this.capacity = capacity;
  }
}

class ModernChai {
  private _sugar = 2;

  get suger() {
    return this._sugar;
  }
  set suger(value: number) {
    if (value > 5) throw new Error("Too Much Suger");
    this._sugar = value;
  }
}

const lalCha = new ModernChai();
lalCha.suger = 2;

class EkChai {
  static shopName = "ChaiCode caffe";

  constructor(public flavour: string) {}
}
console.log(EkChai.shopName);

abstract class Drink {
  abstract make(): void;
}

class MyChai extends Drink {
  make() {
    console.log("Brewing Chi");
  }
}

class Heater {
  heat() {}
}

class ChaiMaker {
  constructor(private heater: Heater) {}

  make() {
    this.heater.heat();
  }
}
