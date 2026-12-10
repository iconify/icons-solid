import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ji_0c1bmn {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 8L22 8L22 20L2 20ZM6 8L6 4L10 4L10 8M14 8L14 4L18 4L18 8M8 11L8 17M5 14L11 14M13 14L19 14");
}
</style><path class="ji_0c1bmn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:car-battery-sharp"} {...others} />);
}

export default Component;
