import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.bor9f05dl {
  d: path("m3 11l7.671-6.819a2 2 0 0 1 2.658 0L21 11m-2-1.778V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9.222m12-1.778V3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.q8fnpdb5t {
  stroke-opacity: 0.4;
  d: path("M5 11h14m-9 10v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4");
}
</style><g class="nrj6p8qat"><path class="q8fnpdb5t"/><path class="bor9f05dl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:cabin-alt-duocolor"} {...others} />);
}

export default Component;
