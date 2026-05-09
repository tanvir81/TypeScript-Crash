function pair<A, B>(a: A, b: B): [A, B] {
  return [a, b];
}

pair("masala", "masala");
pair("masala", "20");
pair("masala", { flavor: "ginger" });

// generic interface
interface Box<Y> {
  content: Y;
}

const numberBox: Box<number> = { content: 10 };
const numberBoxCup: Box<string> = { content: "10" };

interface ApiPromise<T> {
  status: number;
  data: T;
}

const res: ApiPromise<{ flavor: string }> = {
  status: 200,
  data: { flavor: "masala" },
};
