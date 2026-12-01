import { ExpandMark } from "./ExpandMark";

export function Faq() {
  return (
    <section className="faq-section section page-container" id="faq">
      <h2>A few good questions</h2>
      <div className="faq-list">
        {[
          [
            "Can I use the PDF tools yet?",
            "Merge PDFs is ready: open it from the tools section to combine and download your files locally. The other tools are in development. The hero preview uses sample pages only.",
          ],
          [
            "Will my files be uploaded?",
            "No. The merge tool reads and processes files in your browser, then lets you save the result to your device. Your files are never uploaded.",
          ],
          [
            "Will Paneless really be free?",
            "Yes. The project is being built as a free, open-source toolkit, without accounts or paid feature tiers.",
          ],
          [
            "What about large or sensitive files?",
            "Local processing avoids uploading documents, but file size and speed still depend on your browser and available memory. Practical limits will be tested and documented as each tool is released.",
          ],
          [
            "Can I self-host it or read the source?",
            "Self-hosting and public source are core goals. The landing page already builds as static files. A public repository link and complete deployment instructions will be added when the repository is published.",
          ],
        ].map(([question, answer]) => (
          <details key={question}>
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
