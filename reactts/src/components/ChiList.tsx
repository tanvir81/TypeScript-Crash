import type { Chai } from "../types";
import { ChiCard } from "./ChiCard";

interface ChiListProps {
  items: Chai[];
}

export function ChiList({ items }: ChiListProps) {
  return (
    <div>
      {items.map((chai) => (
        <ChiCard key={chai.id} name={chai.name} price={chai.price} />
      ))}
    </div>
  );
}

export default ChiList;
