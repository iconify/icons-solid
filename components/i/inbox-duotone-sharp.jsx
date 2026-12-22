import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.dcxtwrbfu {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 12h5l2 2h4l2-2h5v8H3Z");
}

.ft5dv1b6b {
  fill: none;
}

.t7tz6cdfu {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m3 12l3-8h12l3 8v8H3zm0 0h5l2 2h4l2-2h5");
}
</style><g class="ft5dv1b6b"><path class="dcxtwrbfu"/><path class="t7tz6cdfu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:inbox-duotone-sharp"} {...others} />);
}

export default Component;
