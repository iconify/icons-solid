import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.ipnbyk8yp {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M7 4h10v4l4 12H3L7 8Z");
}

.q6szk1dte {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m17 8l4 12H3L7 8m3 0L9 20m5-12l1 12M7 8V4h10v4M7 8h10");
}
</style><g class="ft5dv1b6b"><path class="ipnbyk8yp"/><path class="q6szk1dte"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:skirt-duotone-sharp"} {...others} />);
}

export default Component;
