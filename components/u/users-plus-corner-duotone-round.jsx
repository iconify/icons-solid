import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.f56i_nsvg {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13 7a4 4 0 1 1-8 0a4 4 0 0 1 8 0M3 21a6 6 0 0 1 8.747-5.336A4 4 0 0 0 12.345 21Z");
}

.ft5dv1b6b {
  fill: none;
}

.yrh48bbpt {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M3 21a6 6 0 0 1 8.71-5.355M15 3a4 4 0 0 1 0 8m0 7h6m-3-3v6");
}
</style><g class="ft5dv1b6b"><path class="f56i_nsvg"/><path class="yrh48bbpt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:users-plus-corner-duotone-round"} {...others} />);
}

export default Component;
