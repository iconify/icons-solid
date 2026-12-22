import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.fd3hfkevl {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M17.345 9H14a4 4 0 0 0-3.974 3.503l-1 8C9 20.667 9 20.834 9 21H4V10l8-7l6 5.248Z");
}

.ft5dv1b6b {
  fill: none;
}

.vi3mfdcoc {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 21H4V10l8-7l6 5.248M17 21h-4l1-8h3m0 0h3l1 8h-4m-3-4h6m-3-4v8");
}
</style><g class="ft5dv1b6b"><path class="fd3hfkevl"/><path class="vi3mfdcoc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:house-solar-panel-corner-duotone-sharp"} {...others} />);
}

export default Component;
