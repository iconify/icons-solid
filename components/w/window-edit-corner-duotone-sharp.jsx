import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.f6eyazr5a {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 20H3V4h18v6.535M3 8h18m-7 13v-3l4-4l3 3l-4 4Z");
}

.ft5dv1b6b {
  fill: none;
}

.v93za3b_w {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 8H3V4h18Zm-7 10l4-4l3 3l-4 4h-3Z");
}
</style><g class="ft5dv1b6b"><path class="v93za3b_w"/><path class="f6eyazr5a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:window-edit-corner-duotone-sharp"} {...others} />);
}

export default Component;
