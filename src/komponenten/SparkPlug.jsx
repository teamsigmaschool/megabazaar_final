export default function SparkPlug({ motor_an }) {
  const an = motor_an === 'on';
  return (
    <div className="teil zuendkerze">
      <div className={an ? 'licht licht_an' : 'licht'}>{an ? 'Licht an' : 'Licht aus'}</div>
    </div>
  );
}
