import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.in-9qswpm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 20V4h7l2 2h9v14h-8M6 7h.01M8 9h.01M6 11h.01M8 15a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2");
}
</style><path class="in-9qswpm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:folder-archive-sharp"} {...others} />);
}

export default Component;
