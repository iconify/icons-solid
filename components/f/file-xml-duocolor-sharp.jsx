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

.tli70rp_c {
  stroke-opacity: 0.4;
  d: path("m3 15l4 6m0-6l-4 6m7 0v-6l2 3l2-3v6m3-6v6h4");
}
</style><g class="nrj6p8qat"><path class="tli70rp_c"/><path class="fmdfjbcbb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:file-xml-duocolor-sharp"} {...others} />);
}

export default Component;
