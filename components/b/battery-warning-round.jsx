import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.eqpusfx7c {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 7H6a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h1m8-10a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3m6-7v4M11 7v6m0 4h.01");
}
</style><path class="eqpusfx7c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:battery-warning-round"} {...others} />);
}

export default Component;
