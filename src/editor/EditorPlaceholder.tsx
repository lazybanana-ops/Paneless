import { PdfDropzone } from "./PdfDropzone";
import { PdfEditorShell } from "./PdfEditorShell";
import type { PdfTool } from "./toolCatalog";

export function EditorPlaceholder({ tool }: { tool: PdfTool }) {
  return (
    <PdfEditorShell
      tool={tool}
      title={`${tool.name}.`}
      description={tool.detail}
    >
      <section className="editor-workspace" aria-label={`${tool.name} editor`}>
        <PdfDropzone
          title="Start with your PDF"
          description="Drop one PDF here, or choose it from your device."
          buttonLabel="Choose PDF"
          onFiles={() => undefined}
        />
        <div className="editor-coming-soon">
          <strong>This workflow is next in the editor.</strong>
          <p>
            The upload, page preview, progress, cancellation, and export
            pieces are shared here so this tool can plug in without changing
            the rest of FreeDF.
          </p>
        </div>
      </section>
    </PdfEditorShell>
  );
}
