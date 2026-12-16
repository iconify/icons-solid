import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.miezjib0v {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 7L17 7L17 17L7 17L7 7ZM7 1L7 4M7 20L7 23M1 7L4 7M20 7L23 7M17 1L17 4M17 20L17 23M1 17L4 17M20 17L23 17");
}
</style><path class="miezjib0v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:crop-marks-sharp"} {...others} />);
}

export default Component;
