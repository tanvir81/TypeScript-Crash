import "./App.css";
import { ChiCard } from "./components/ChiCard.tsx";
import { Counter } from "./components/Counter.tsx";

import type { Chai } from "./types.ts";
import ChiList from "./components/ChiList.tsx";
import { OrderForm } from "./components/OrderForm.tsx";
import { Card } from "./components/Card.tsx";

const menu: Chai[] = [
  {
    id: 1,
    name: "Mashala",
    price: 15,
  },
  {
    id: 2,
    name: "Ginger",
    price: 25,
  },
  {
    id: 3,
    name: "Green Tea",
    price: 10,
  },
];

function App() {
  return (
    <>
      <div>
        <h1>Vite + React</h1>
        <ChiCard name="HeadPhone" price={5000}></ChiCard>
        <ChiCard name="iPhone" price={80000}></ChiCard>
      </div>
      <div>
        <Counter></Counter>
      </div>
      <div>
        <ChiList items={menu} />
      </div>
      <div>
        <OrderForm
          onSubmit={(order) => {
            console.log("placed", order.name, order.cups);
          }}
        />
      </div>
      <div>
        <Card
          title="My Card"
          description="This is a simple card."
          footer={<button>Click me</button>}
        />
      </div>
    </>
  );
}

export default App;
