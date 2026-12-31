import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.npvjx9_-f {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M7 3h10v3l3 4v11H4V10l3-4Z");
}

.sxu-xtblz {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 3h10v3l3 4v11H4V10l3-4zm0 3l3 4v11m0-11h10m-5 3s-2 1.5-2 3a2 2 0 1 0 4 0c0-1.5-2-3-2-3");
}
</style><g class="ft5dv1b6b"><path class="npvjx9_-f"/><path class="sxu-xtblz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:milk-duotone-sharp"} {...others} />);
}

export default Component;
