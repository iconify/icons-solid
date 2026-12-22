import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.npw9f8bos {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 11.535h-.988a4.013 4.013 0 0 0-5.778 2.1a1 1 0 0 1-.599.599A4.004 4.004 0 0 0 11.12 19H3V5h18Z");
}

.v-rbo5bwk {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 19H3V5h18v6.535M3 9h18M7 15h4m4 3h6m-3-3v6");
}
</style><g class="ft5dv1b6b"><path class="npw9f8bos"/><path class="v-rbo5bwk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:credit-card-plus-corner-duotone-sharp"} {...others} />);
}

export default Component;
