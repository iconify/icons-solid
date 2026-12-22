import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.sibgplclv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 11c0 1.105 2.686 2 6 2s6-.895 6-2s-2.686-2-6-2s-6 .895-6 2m0 0v8c0 1.105 2.686 2 6 2s6-.895 6-2v-8M9 15c0 1.105 2.686 2 6 2s6-.895 6-2M3 5c0-1.105 2.686-2 6-2s6 .895 6 2M9 7c-3.314 0-6-.895-6-2v8l2 1M3 9l2 1");
}
</style><path class="sibgplclv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:coins-stack-round"} {...others} />);
}

export default Component;
