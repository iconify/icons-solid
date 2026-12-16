import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cth5qi8db {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 6L14 6C14.5523 6 15 6.4477 15 7L15 13C15 13.5523 14.5523 14 14 14L8 14C7.4477 14 7 13.5523 7 13L7 7C7 6.4477 7.4477 6 8 6Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.tckn_jboi {
  d: path("M8 7L14 7L14 13L8 13L8 7ZM2 19L2 18C2 14 4.5 10 8 10M14 10C18 10 22 8 22 4L22 3M19 13L19 21M15 17L23 17");
}
</style><g class="gp_8x1bzb"><path class="cth5qi8db"/><path class="tckn_jboi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:vector-point-plus-sharp-two-tone"} {...others} />);
}

export default Component;
