import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.ml6g4ab0k {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.329 15.84a8.414 8.414 0 0 0-16.829 0v16.32a8.414 8.414 0 0 0 16.829 0z");
}

.w32l0pbri {
  cx: 34.086px;
  cy: 15.841px;
  r: 8.414px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><circle class="w32l0pbri"/><path class="ml6g4ab0k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:rool"} {...others} />);
}

export default Component;
