import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.doghthkdt {
  cx: 18.44px;
  cy: 8.495px;
  r: 3.995px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.p2fmseb7f {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m12.547 17.683l9.41-1.792V43.5");
}

.p3hczs86i {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M15.169 17.184V43.5m-2.971 0h22.87l.734-7.292c-1.148 4.644-5.028 7.292-8.024 7.292");
}
</style><path class="p3hczs86i"/><path class="p2fmseb7f"/><circle class="doghthkdt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:linga"} {...others} />);
}

export default Component;
