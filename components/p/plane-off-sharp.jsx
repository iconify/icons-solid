import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.tyyz6jo0j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m14 7l2-2c2-2 3-2 4-1s1 2-1 4l-2 2m.333 6.333L18 19l-2 2l-4-6l-3 2v3l-1 1l-2-3l-3-2l1-1h3l2-3l-6-4l2-2l2.667.667M3 2l19 19");
}
</style><path class="tyyz6jo0j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:plane-off-sharp"} {...others} />);
}

export default Component;
