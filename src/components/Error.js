function Error() {
  return (
    <div className="state-view">
      <div className="error-box" role="alert">
        <span aria-hidden="true">⚠️</span>
        <div>
          <h3>Unable to load questions</h3>
          <p>Please check your question dataset or restart the server.</p>
        </div>
      </div>
    </div>
  );
}

export default Error;
