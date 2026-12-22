import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.d_nccalyj {
  stroke-opacity: 0.4;
  d: path("m3 15l2 6l2-6m3 0v4c0 1.1.9 2 2 2s2-.9 2-2v-4m7 0h-4v6h4m-4-3h3");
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
</style><g class="nrj6p8qat"><path class="d_nccalyj"/><path class="fmdfjbcbb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:file-vue-duocolor-sharp"} {...others} />);
}

export default Component;
