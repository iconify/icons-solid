import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.og3oqnbqt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 10l-1 5l3 6m-3-6l-3 6m4-11l2 3l2 1m-4-4l-3 2l-1 3m4-10a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}
</style><path class="og3oqnbqt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:walking-round"} {...others} />);
}

export default Component;
