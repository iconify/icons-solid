import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.pap48hbbp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 3c-2 1-3 3-2 5c-1-1-2-1-4-1c0 2 0 4 2 5H6q0 6 6 6t6-6h-2c2-1 2-3 2-5c-2 0-3 0-4 1c1-2 0-4-2-5m-2 5l2 2l2-2m-6 4l4 2l4-2m-4-2v4m0 0v4m0 0v3");
}
</style><path class="pap48hbbp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:wheat-round"} {...others} />);
}

export default Component;
