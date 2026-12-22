import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.hlou_vbse {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 3C4 5 4 7 6 9c3-1 3-4 1-6M3 9c0 4 1 5 5 5c0-4-1-5-5-5m0 7c2 3 6 3 8 1c-2-3-6-3-8-1M17 3c3 2 3 4 1 6c-3-1-3-4-1-6m4 6c0 4-1 5-5 5c0-4 1-5 5-5m0 7c-2 3-6 3-8 1c2-3 6-3 8-1M8 14l7 7m1-7l-7 7");
}
</style><path class="hlou_vbse"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:laurel-wreath-round"} {...others} />);
}

export default Component;
