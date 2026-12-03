type Props = {
  title: string;
  detail?: string;
  completed?: number;
  total?: number;
  retry?: () => void;
  back?: string;
  backLabel?: string;
};

export function WorkspaceLoading({
  title,
  detail,
  completed,
  total,
  retry,
  back,
  backLabel,
}: Props) {
  return (
    <main className="workspace-loading">
      <div className="workspace-loading-sheet" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div
        className="workspace-loading-status"
        role={retry ? "alert" : "status"}
        aria-atomic="true"
      >
        <h1>{title}</h1>
        {detail && <p>{detail}</p>}
        {total !== undefined && (
          <p>
            {completed} of {total} {total === 1 ? "tool" : "tools"} ready
          </p>
        )}
      </div>
      {retry && (
        <button className="button button-primary" onClick={retry}>
          Try again
        </button>
      )}
      {back && <a href={back}>{backLabel}</a>}
    </main>
  );
}
