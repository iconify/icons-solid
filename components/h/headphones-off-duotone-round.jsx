import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.fearr1bwf {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M6 19H5a2.003 2.003 0 0 1-2-2v-3a2.003 2.003 0 0 1 2-2h1a2.003 2.003 0 0 1 2 2v3Zm13-7a2.003 2.003 0 0 1 2 2v3a2.003 2.003 0 0 1-2 2h-1a2.003 2.003 0 0 1-2-2v-2Z");
}

.ft5dv1b6b {
  fill: none;
}

.td0-rdbrj {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 12a7 7 0 0 1 12.425-4.425M6 19H5a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v3m11-5a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-2M3 22L22 3");
}
</style><g class="ft5dv1b6b"><path class="fearr1bwf"/><path class="td0-rdbrj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:headphones-off-duotone-round"} {...others} />);
}

export default Component;
