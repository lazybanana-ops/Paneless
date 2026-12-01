import { Icon } from "../landing/Icon";

export function Brand() {
  return (
    <a
      href="#"
      aria-label="Paneless home"
      className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight text-ink"
    >
      <span className="flex size-10 items-center justify-center rounded-xl bg-brand text-white">
        <Icon name="file" />
      </span>
      Paneless
    </a>
  );
}
