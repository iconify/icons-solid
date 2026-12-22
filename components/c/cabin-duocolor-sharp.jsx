import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ipvgqbcxm {
  d: path("m12 3l8 7v11H4V10zm5 4.375V3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rryj32btb {
  stroke-opacity: 0.4;
  d: path("M4 10h16M10 21v-5h4v5");
}
</style><g class="nrj6p8qat"><path class="rryj32btb"/><path class="ipvgqbcxm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:cabin-duocolor-sharp"} {...others} />);
}

export default Component;
