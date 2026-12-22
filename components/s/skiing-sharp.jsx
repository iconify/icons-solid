import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.alds2yb4f {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 9l-5 3l4 2l-2 3m3-8l4 3M3 15l15 5c1.5.5 3 0 3-2M4 5l8 4m2-4a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}
</style><path class="alds2yb4f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:skiing-sharp"} {...others} />);
}

export default Component;
