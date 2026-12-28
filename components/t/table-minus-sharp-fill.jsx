import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cewvq4bvm {
  d: path("M12 21L3 21L3 3L21 3L21 12M3 9L21 9M3 15L12 15M9 9L9 21M14 18L22 18");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.lncm_1bub {
  fill: currentColor;
  d: path("M3 3L21 3L21 9L3 9Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="lncm_1bub"/><path class="cewvq4bvm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:table-minus-sharp-fill"} {...others} />);
}

export default Component;
