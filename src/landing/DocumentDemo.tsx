import { useState } from "react";
import type { CSSProperties } from "react";
import { Icon } from "./Icon";
import { Button, Card } from "../components/MaterialControls";
import "./DocumentDemo.css";

export function DocumentDemo() {
  const [pages, setPages] = useState([1, 2, 3]);
  const [selected, setSelected] = useState(2);
  const [rotations, setRotations] = useState<Record<number, number>>({});
  const [message, setMessage] = useState("Select a page. Make it your own.");
  function rotate() {
    setRotations({
      ...rotations,
      [selected]: ((rotations[selected] || 0) + 90) % 360,
    });
    setMessage(`Page ${selected} rotated. All within this browser.`);
  }
  function move() {
    const index = pages.indexOf(selected);
    const next = [...pages];
    const destination = (index + 1) % pages.length;
    [next[index], next[destination]] = [next[destination], next[index]];
    setPages(next);
    setMessage(`Page ${selected} moved to position ${destination + 1}.`);
  }
  function reset() {
    setPages([1, 2, 3]);
    setSelected(2);
    setRotations({});
    setMessage("Sample reset. Try another arrangement.");
  }
  return (
    <div className="demo-wrap">
      <Card
        shadow={false}
        className="document-demo"
        role="region"
        aria-label="Interactive sample PDF preview"
      >
        <div className="window-bar">
          <span className="window-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>Page edit</span>
          <Icon name="lock" />
        </div>
        <div className="demo-body">
          <div className="demo-heading">
            <div>
              <h2>Every page in its place</h2>
              <p>
                weekend-plans.pdf <span>· 3 pages</span>
              </p>
            </div>
            <span className="sample-label">Sample</span>
          </div>
          <div className="page-grid">
            {pages.map((number) => (
              <button
                key={number}
                className={`page-option ${selected === number ? "is-selected" : ""}`}
                aria-label={`Select page ${number}`}
                aria-pressed={selected === number}
                onClick={() => setSelected(number)}
              >
                <div className="paper-viewport">
                  <div
                    className={`paper paper-${number}`}
                    style={
                      {
                        "--rotation": `${rotations[number] || 0}deg`,
                      } as CSSProperties
                    }
                    aria-hidden="true"
                  >
                    <span className="paper-brand">A few days away</span>
                    {number === 1 ? (
                      <>
                        <strong>
                          The long
                          <br />
                          weekend
                        </strong>
                        <div className="paper-sun" />
                        <span className="paper-bottom">
                          A slower kind of itinerary
                        </span>
                      </>
                    ) : number === 2 ? (
                      <>
                        <strong>
                          Room to
                          <br />
                          wander
                        </strong>
                        <div className="paper-line wide" />
                        <div className="paper-line" />
                        <div className="paper-photo">
                          <span />
                        </div>
                        <div className="paper-line wide" />
                      </>
                    ) : (
                      <>
                        <strong>
                          The small
                          <br />
                          details
                        </strong>
                        <div className="paper-line wide" />
                        <div className="paper-line" />
                        <div className="paper-list">
                          <i />
                          <i />
                          <i />
                        </div>
                        <span className="paper-bottom">
                          Take the scenic route
                        </span>
                      </>
                    )}
                  </div>
                </div>
                <span className="page-number">
                  {number}
                  <span className="selection-check">
                    {selected === number && <Icon name="check" />}
                  </span>
                </span>
              </button>
            ))}
          </div>
          <div className="demo-controls">
            <Button ripple={false} onClick={rotate}>
              <Icon name="rotate" />
              Rotate page
            </Button>
            <Button ripple={false} onClick={move}>
              <Icon name="reorder" />
              Move page
            </Button>
            <Button ripple={false} className="reset-button" onClick={reset}>
              Reset
            </Button>
          </div>
          <p className="demo-message" role="status">
            {message}
          </p>
        </div>
        <div className="demo-footer">
          <span>
            <Icon name="lock" />
            Interactive sample
          </span>
          <a href="#tools?group=pages">
            Explore page edit <span aria-hidden="true">→</span>
          </a>
        </div>
      </Card>
    </div>
  );
}
