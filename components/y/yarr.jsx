import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.h3xqu_b4s {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 15.146v22");
}

.j3s9ivbxi {
  width: 37px;
  height: 37px;
  x: 5.5px;
  y: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4px;
  ry: 4px;
}

.mm7mopx6v {
  cx: 24px;
  cy: 12.646px;
  r: 2.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.pgkd1wbow {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M14 27.146h4m12 0h4m0 0a10 10 0 1 1-20 0");
}

.qkp0fk6oe {
  cx: 24px;
  cy: 12.646px;
  r: 0.75px;
  fill: currentColor;
}
</style><rect class="j3s9ivbxi"/><path class="h3xqu_b4s"/><circle class="mm7mopx6v"/><circle class="qkp0fk6oe"/><path class="pgkd1wbow"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:yarr"} {...others} />);
}

export default Component;
