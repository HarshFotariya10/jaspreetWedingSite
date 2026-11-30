export default function MusicToggle({ playing, onToggle }) {
  return (
    <button
      className={`music-toggle${playing ? '' : ' is-muted'}`}
      type="button"
      onClick={onToggle}
      aria-pressed={playing}
      aria-label={playing ? 'Turn music off' : 'Turn music on'}
    >
      <span className="music-toggle__disc">
        <svg
          className="music-toggle__icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      </span>
      <svg
        className="music-toggle__slash"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <line x1="3" y1="3" x2="21" y2="21" />
      </svg>
    </button>
  );
}
