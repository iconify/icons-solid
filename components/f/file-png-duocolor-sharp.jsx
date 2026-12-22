import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.fmdfjbcbb {
  d: path("M5 11V3h8m6 6v2m-6-8l6 6m-6-6v6h6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.tsjqrtbpn {
  stroke-opacity: 0.4;
  d: path("M3 21v-6m0 0h2c1.1 0 2 .9 2 2s-.9 2-2 2H3m7 2v-6l4 6v-6m7 0h-2c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h2v-3h-1");
}
</style><g class="nrj6p8qat"><path class="tsjqrtbpn"/><path class="fmdfjbcbb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:file-png-duocolor-sharp"} {...others} />);
}

export default Component;
