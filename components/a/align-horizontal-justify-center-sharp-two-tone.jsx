import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.kr34891pz {
  d: path("M3 6L8 6L8 18L3 18ZM12 1L12 23M16 6L21 6L21 18L16 18Z");
}

.m4u_43yex {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 1L13 23L11 23L11 1ZM9 12L9 18C9 18.5523 8.5523 19 8 19L3 19C2.4477 19 2 18.5523 2 18L2 6C2 5.4477 2.4477 5 3 5L8 5C8.5523 5 9 5.4477 9 6ZM22 12L22 18C22 18.5523 21.5523 19 21 19L16 19C15.4477 19 15 18.5523 15 18L15 6C15 5.4477 15.4477 5 16 5L21 5C21.5523 5 22 5.4477 22 6Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="m4u_43yex"/><path class="kr34891pz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:align-horizontal-justify-center-sharp-two-tone"} {...others} />);
}

export default Component;
