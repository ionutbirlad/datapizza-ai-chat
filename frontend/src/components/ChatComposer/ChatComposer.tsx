import './ChatComposer.css';

type Props = {
  value: string;
  disabled?: boolean;
  isStreaming?: boolean;
  onChange: (_value: string) => void;
  onSubmit: () => void;
  onStop?: () => void;
};

export default function ChatComposer({
  value,
  disabled,
  isStreaming,
  onChange,
  onSubmit,
  onStop,
}: Props) {
  return (
    <div className="chatComposer">
      <div className="chatComposer__inner">
        <textarea
          className="chatComposer__input"
          placeholder="Scrivi un messaggio…"
          rows={2}
          value={value}
          onChange={(e) => onChange(e.currentTarget.value)}
          disabled={disabled}
        />

        <div className="chatComposer__actions">
          {isStreaming ? (
            <button
              type="button"
              className="chatComposer__button chatComposer__button--secondary"
              onClick={onStop}
              disabled={!onStop}
            >
              Stop
            </button>
          ) : null}

          <button
            type="button"
            className="chatComposer__button"
            onClick={onSubmit}
            disabled={disabled || !value.trim()}
          >
            Invia
          </button>
        </div>
      </div>
    </div>
  );
}
