import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.h39yzrh8n {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 3L20 3L13 11.5001L13 19L9 21L9 11.5001L2 3ZM19.5 12.5L19.5 13.5L19.5 18.5L19.5 19.5M16 16L17 16L22 16L23 16");
}
</style><path class="h39yzrh8n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:filter-plus-sharp"} {...others} />);
}

export default Component;
