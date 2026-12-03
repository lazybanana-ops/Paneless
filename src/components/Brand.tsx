import logo from "../assets/logo-small.png";

export function Brand() {
  return (
    <a
      href="#"
      aria-label="Paneless home"
      className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight text-ink"
    >
      <img src={logo} alt="" className="size-11 object-contain" />
      Paneless
    </a>
  );
}
