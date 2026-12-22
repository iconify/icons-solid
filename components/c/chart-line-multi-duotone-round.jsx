import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ttbzs0mag {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m7 10l2.232-2.232A2.88 2.88 0 0 1 13 7.5a2.88 2.88 0 0 0 3.768-.268L21 3M3 4v12a4 4 0 0 0 4 4h14M7 16l2.211-1.658A3.62 3.62 0 0 1 13 14a3.42 3.42 0 0 0 3.718-.431L21 10");
}
</style><path class="ttbzs0mag"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:chart-line-multi-duotone-round"} {...others} />);
}

export default Component;
