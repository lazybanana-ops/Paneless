import type { ComponentProps } from "react";
import {
  Button as MaterialButton,
  type ButtonProps,
} from "@material-tailwind/react/components/Button";
import {
  Card as MaterialCard,
  type CardProps,
} from "@material-tailwind/react/components/Card";

// Material Tailwind 2's generated Pick declarations make removed React DOM props
// required. Use its original prop interfaces without forwarding obsolete events.
export function Button(props: ButtonProps) {
  return (
    <MaterialButton {...(props as ComponentProps<typeof MaterialButton>)} />
  );
}
export function Card(props: CardProps) {
  return <MaterialCard {...(props as ComponentProps<typeof MaterialCard>)} />;
}
