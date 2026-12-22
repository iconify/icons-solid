import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ah9sblbga {
  stroke-opacity: 0.4;
  d: path("M5 21v-6m0 0h2c1.1 0 2 .9 2 2s-.9 2-2 2H5m2 0l2 2m4-6h4c2.3 0 3 2 0 3c3 1 2.3 3 0 3h-4Z");
}

.fmdfjbcbb {
  d: path("M5 11V3h8m6 6v2m-6-8l6 6m-6-6v6h6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="ah9sblbga"/><path class="fmdfjbcbb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:file-rb-duocolor-sharp"} {...others} />);
}

export default Component;
