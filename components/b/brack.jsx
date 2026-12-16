import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.d8_j8127i {
  cx: 30.633px;
  cy: 30.313px;
  r: 1.867px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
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

.qq1j03bgg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.249 24a4.09 4.09 0 0 1 0 8.18H15.5V15.82h6.749a4.09 4.09 0 0 1 0 8.18m0 0H15.5");
}
</style><rect class="j3s9ivbxi"/><path class="qq1j03bgg"/><circle class="d8_j8127i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:brack"} {...others} />);
}

export default Component;
