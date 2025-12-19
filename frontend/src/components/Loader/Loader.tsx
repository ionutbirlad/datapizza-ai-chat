import './Loader.css';

export default function Loader({ loadingText }: { loadingText: string }) {
  return (
    <div className="loader">
      <div className="loader__spinner" />
      <p>{loadingText}</p>
    </div>
  );
}
