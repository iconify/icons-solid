import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.u_iufib1z {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 3C2 2.4477 2.4477 2 3 2L21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21Z");
  stroke: none;
}

.xc5lheb-v {
  d: path("M3 3L21 3L21 21L3 21ZM8 8L16 8L16 16L8 16ZM3 3L8 8M21 3L16 8M21 21L16 16M3 21L8 16");
}
</style><g class="gp_8x1bzb"><path class="u_iufib1z"/><path class="xc5lheb-v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:square-inset-sharp-two-tone"} {...others} />);
}

export default Component;
