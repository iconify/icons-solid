import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.e0mivb-zv {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 10H3V4h18Zm-9 10H3v-6h9.128v.975A4 4 0 0 0 12 16.019Z");
}

.ft5dv1b6b {
  fill: none;
}

.jd1_woaps {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 4h18v6H3zm9 16H3v-6h9.128M7 7zm0 10zm9-1l4 4m0-4l-4 4");
}
</style><g class="ft5dv1b6b"><path class="e0mivb-zv"/><path class="jd1_woaps"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:server-close-corner-duotone-sharp"} {...others} />);
}

export default Component;
