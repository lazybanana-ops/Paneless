import { ExpandMark } from "./ExpandMark";

export function Faq() {
  return (
    <section
      className="landing-faq section page-container"
      id="faq"
      aria-labelledby="faq-title"
    >
      <div>
        <p className="landing-kicker">A few useful details</p>
        <h2 id="faq-title">Before you begin</h2>
        <p>
          What you can use today,
          <br />
          and what comes next.
        </p>
      </div>
      <div className="faq-list">
        {[
          [
            "What can I use today?",
            <>
              The new grouped workspace is an interactive design preview with
              sample pages. For your own files, the existing{" "}
              <a href="#tools/merge">merge</a> and{" "}
              <a href="#tools/reorder">reorder</a> tools are available now.
            </>,
          ],
          [
            "Are desktop and mobile apps available?",
            "Not yet. Both are planned. Supported platforms, download links, and release dates will be shared when they are ready.",
          ],
          [
            "Are my documents uploaded?",
            "The current merge and reorder tools process your documents locally in your browser. The workspace preview uses sample pages and does not read or upload your files.",
          ],
          [
            "Why do I choose my tools first?",
            "Related actions share one workspace. Choosing the actions you need keeps your controls focused, and you can change that selection while you work.",
          ],
          [
            "Do I need an account?",
            "No account is needed to try the browser preview or use the current merge and reorder tools.",
          ],
          [
            "Can I use large PDFs?",
            "File size and speed depend on your device and available browser memory. Start with a smaller document if your browser struggles with a large file.",
          ],
        ].map(([question, answer], index) => (
          <details key={index}>
            <summary>
              {question}
              <ExpandMark />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
