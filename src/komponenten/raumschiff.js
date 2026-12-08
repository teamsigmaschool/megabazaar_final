export default function Raumschiff({ x_axis, y_axis }) {
  return (
    <img
      className={'schiff x_axis_' + x_axis + ' y_axis_' + y_axis}
      src="/images/raumschiff.png"
      width="70"
    />
  );
}
