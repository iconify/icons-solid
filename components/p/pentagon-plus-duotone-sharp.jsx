import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cav12m07g {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 3l9 7l-3 11H6L3 10zM9 13h6m-3-3v6");
}

.ft5dv1b6b {
  fill: none;
}

.lon2yqb-x {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m12 3l9 7l-3 11H6L3 10Z");
}
</style><g class="ft5dv1b6b"><path class="lon2yqb-x"/><path class="cav12m07g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:pentagon-plus-duotone-sharp"} {...others} />);
}

export default Component;
