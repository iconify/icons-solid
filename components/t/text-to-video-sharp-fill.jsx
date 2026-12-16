import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.u_95jybqu {
  d: path("M2 5L2 2L8 2L8 5M5 2L5 10M2.5 9L7.5 9");
}

.us7e6_bae {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M11 4L22 4C22.5523 4 23 4.4477 23 5L23 22C23 22.5523 22.5523 23 22 23L5 23C4.4477 23 4 22.5523 4 22L4 12L8.33 12L11 9.33L11 4ZM11 10.9L11 16.1L16 13.5L11 10.9Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="us7e6_bae"/><path class="u_95jybqu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:text-to-video-sharp-fill"} {...others} />);
}

export default Component;
