import { Icon } from "./Icon";

export function Privacy() {
  return (
    <section className="privacy-section" id="privacy">
      <div className="page-container privacy-inner">
        <div className="privacy-copy">
          <h2>
            Your files don’t
            <br />
            need a round trip.
          </h2>
          <p>
            Most online PDF tools start with an upload. Paneless is being built
            to do the work in your browser, so your documents never have to
            leave your device.
          </p>
          <a className="text-link" href="#privacy-proof">
            See how to verify it
          </a>
        </div>
        <div className="privacy-flow">
          <div className="flow-device">
            <Icon name="file" />
            <span>Your original</span>
          </div>
          <div className="local-processing">
            <Icon name="lock" />
            <strong>Your browser</strong>
            <span>Open · Edit · Save</span>
          </div>
          <div className="flow-device">
            <Icon name="check" />
            <span>Your finished PDF</span>
          </div>
          <p>The entire journey stays on your device</p>
        </div>
      </div>
      <div className="page-container proof-row" id="privacy-proof">
        <div>
          <h3>Privacy you can inspect</h3>
          <p>
            Use your browser’s Network panel while merging to check that
            document data never leaves your device.
          </p>
        </div>
        <div>
          <h3>Code you can question</h3>
          <p>
            Public source is part of the plan. Read the processing code, report
            an issue, or host your own copy.
          </p>
        </div>
        <div>
          <h3>Only the essentials</h3>
          <p>
            No account to create. No document storage on a server. Just a
            focused set of tools that runs locally.
          </p>
        </div>
      </div>
    </section>
  );
}
