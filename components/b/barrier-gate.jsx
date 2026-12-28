import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.o8rdnecvq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 3C6.1046 3 7 3.8954 7 5L7 21L3 21L3 5C3 3.8954 3.8954 3 5 3ZM2 21L8 21M7 8L20.5 8C21.3284 8 22 8.6716 22 9.5L22 11.5C22 12.3284 21.3284 13 20.5 13L7 13M10.65 13L13.15 8M15.65 13L18.15 8");
}
</style><path class="o8rdnecvq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:barrier-gate"} {...others} />);
}

export default Component;
