import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.n7sq4abaq {
  d: path("M15 20L23 20");
}

.occ6ghbks {
  stroke-opacity: 0.4;
  d: path("M2 12L20 12L20 3L2 3L2 21L11 21L11 3");
}
</style><g class="gp_8x1bzb"><path class="occ6ghbks"/><path class="n7sq4abaq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:grid-2x2-minus-sharp-duotone"} {...others} />);
}

export default Component;
