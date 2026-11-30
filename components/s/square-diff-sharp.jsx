import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.a40_eqb9a {
  d: path("M3 3L21 3L21 21L3 21Z");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pasgmvbqd {
  d: path("M12 6L12 14M8 10L16 10M8 17L16 17");
}
</style><g class="gp_8x1bzb"><path class="a40_eqb9a"/><path class="pasgmvbqd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:square-diff-sharp"} {...others} />);
}

export default Component;
