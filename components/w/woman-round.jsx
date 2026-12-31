import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ar3y30bow {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 17v3a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-3H8a.58.58 0 0 1-.504-.868l3.216-5.628A1 1 0 0 1 11.58 10h.84a1 1 0 0 1 .868.504l3.216 5.628A.58.58 0 0 1 16 17zM10 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}
</style><path class="ar3y30bow"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:woman-round"} {...others} />);
}

export default Component;
