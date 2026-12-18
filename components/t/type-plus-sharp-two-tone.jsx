import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.a49-7_b0m {
  stroke-opacity: 0.4;
  d: path("M2 7L2 3L18 3L18 7M10 3L10 21M5 21L15 21");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.z9fxo3b7c {
  d: path("M19 13L19 21M15 17L23 17");
}
</style><g class="gp_8x1bzb"><path class="a49-7_b0m"/><path class="z9fxo3b7c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:type-plus-sharp-two-tone"} {...others} />);
}

export default Component;
