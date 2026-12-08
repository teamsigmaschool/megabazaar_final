import Engine from './Engine.jsx';

export default function Bodiss({ powerStatus }) {
  return (
    <div className="teil karosserie">
      <Engine powerStatus={powerStatus} />
    </div>
  );
}
