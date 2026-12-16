import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.xkeisu6yh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.57 42.5h36.86L24 5.5zm20.7-16.56L5.57 42.5M24.09 6.314l3.288 29.59M18.61 32.06L42.43 42.5");
}
</style><path class="xkeisu6yh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:cmake"} {...others} />);
}

export default Component;
