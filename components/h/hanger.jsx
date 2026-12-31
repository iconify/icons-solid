import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.rk9xmpb9x {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 12l7.941 4.235A2 2 0 0 1 19 20H5a2 2 0 0 1-.941-3.765ZM9 7a3 3 0 0 1 6 0c0 2.5-3 2.5-3 5");
}
</style><path class="rk9xmpb9x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:hanger"} {...others} />);
}

export default Component;
