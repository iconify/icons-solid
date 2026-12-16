import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.p7e7qpbqr {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8 5L14 5L14 11L8 11L8 5ZM2 17L2 16C2 12 4.5 8 8 8M14 8C18 8 22 6 22 2L22 1M17.3609 22L14.9731 14.9673L22 17.4723L19.0285 18.9112L17.3609 22Z");
}
</style><path class="p7e7qpbqr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:vector-point-cursor-sharp"} {...others} />);
}

export default Component;
