import type { PropsWithChildren, ReactNode } from "react";

interface CardProps extends PropsWithChildren {
  title: string;
  description?: string;
  imageUrl?: string;
  footer?: ReactNode;
}

export function Card({ title, description, imageUrl, footer }: CardProps) {
  return (
    <div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      {imageUrl && <img src={imageUrl} alt={title} />}
      {footer}
    </div>
  );
}
