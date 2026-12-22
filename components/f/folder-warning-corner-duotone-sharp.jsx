import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.j2nu1tb1b {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 20H3V4h7l2 2h9v5.535M18 15v3m0 3h.01");
}

.pj2wdqd5v {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6h9v5.535h-1A4 4 0 0 0 14 15v5H3V4h7Z");
}
</style><g class="ft5dv1b6b"><path class="pj2wdqd5v"/><path class="j2nu1tb1b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:folder-warning-corner-duotone-sharp"} {...others} />);
}

export default Component;
