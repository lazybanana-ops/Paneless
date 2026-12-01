import { Icon } from "./Icon";

export function Principles() {
  return (
    <div className="principles page-container">
      <p>
        A little less friction.
        <br />
        <span>A lot more ownership.</span>
      </p>
      <span>
        <Icon name="lock" />
        Files stay with you
      </span>
      <span>
        <Icon name="code" />
        Open-source by design
      </span>
      <span>
        <Icon name="file" />
        No account needed
      </span>
    </div>
  );
}
