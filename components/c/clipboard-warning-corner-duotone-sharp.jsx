import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.m3rqj8bhi {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 11.121A4.02 4.02 0 0 0 14 15v6H5V5h14Z");
}

.tifw-obou {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 5H5v16h9m5-10V5h-4M9 5V3h6v2M9 5v2h6V5m3 10v3m0 3h.01");
}
</style><g class="ft5dv1b6b"><path class="m3rqj8bhi"/><path class="tifw-obou"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:clipboard-warning-corner-duotone-sharp"} {...others} />);
}

export default Component;
