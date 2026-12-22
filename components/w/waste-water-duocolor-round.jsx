import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.d3982nsym {
  stroke-opacity: 0.4;
  d: path("M4 21c2 0 2-2 4-2s2 2 4 2s2-2 4-2s2 2 4 2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.x_n1hwblw {
  d: path("M3 5h12a4 4 0 0 1 4 4v4h-6v-3a1 1 0 0 0-1-1H3zm0-2v8m8 2h10");
}
</style><g class="nrj6p8qat"><path class="d3982nsym"/><path class="x_n1hwblw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:waste-water-duocolor-round"} {...others} />);
}

export default Component;
