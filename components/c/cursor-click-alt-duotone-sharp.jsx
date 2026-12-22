import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.wgnatvx2g {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m11 11l9 3l-2 1l3 3l-3 3l-3-3l-1 2zm-5 0H3m8-5V3M7 7L5 5m10 2l2-2M7 15l-2 2");
}

.wi91qid_f {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m11 11l9 3l-2 1l3 3l-3 3l-3-3l-1 2Z");
}
</style><g class="ft5dv1b6b"><path class="wi91qid_f"/><path class="wgnatvx2g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:cursor-click-alt-duotone-sharp"} {...others} />);
}

export default Component;
