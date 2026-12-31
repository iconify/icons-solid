import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.kd8wifb0j {
  d: path("M5 11a3.25 3.25 0 0 1-2-3a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3a3.25 3.25 0 0 1-2 3v8H7a2 2 0 0 1-2-2z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.sx0om_b7d {
  stroke-opacity: 0.4;
  d: path("M13 5h5a3 3 0 0 1 3 3a3.25 3.25 0 0 1-2 3v6a2 2 0 0 1-2 2h-3");
}
</style><g class="nrj6p8qat"><path class="sx0om_b7d"/><path class="kd8wifb0j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:bread-duocolor-round"} {...others} />);
}

export default Component;
