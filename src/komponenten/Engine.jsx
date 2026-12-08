import SparkPlug from './SparkPlug.jsx';

export default function Engine({ powerStatus }) {
  return (
    <div className="teil motor">
      <SparkPlug motor_an={powerStatus} />
    </div>
  );
}
