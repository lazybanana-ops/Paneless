export function Principles() {
  return (
    <section
      className="landing-steps page-container"
      aria-label="How the workspace works"
    >
      {[
        [
          "01",
          "Choose your tools",
          "Start with a task, then choose the actions you need.",
        ],
        [
          "02",
          "Make room for your pages",
          "Switch between related actions in the same workspace.",
        ],
        [
          "03",
          "Review before you save",
          "Check the result and keep your original document.",
        ],
      ].map(([number, title, copy]) => (
        <div key={number}>
          <span>{number}</span>
          <div>
            <h2>{title}</h2>
            <p>{copy}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
