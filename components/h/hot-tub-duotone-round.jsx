import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.nk6eb5bmv {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 16v-3h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4");
}

.tekcvgq3e {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 13h18M4 13v3a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4v-3M8 13v7m4-7v7m4-7v7M6 9q1.334-1.5 0-3t0-3m6 6q1.334-1.5 0-3t0-3m6 6q1.334-1.5 0-3t0-3");
}
</style><g class="ft5dv1b6b"><path class="nk6eb5bmv"/><path class="tekcvgq3e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:hot-tub-duotone-round"} {...others} />);
}

export default Component;
