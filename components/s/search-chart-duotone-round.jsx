import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.f-imhsbzy {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 10a7 7 0 1 1 14 0a7 7 0 0 1-14 0");
}

.ft5dv1b6b {
  fill: none;
}

.okfxnr7dx {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 10a7 7 0 1 0 14 0a7 7 0 0 0-14 0m12 5l6 6M7 12l1.293-1.293a1 1 0 0 1 1.414 0l.586.586a.72.72 0 0 0 1.154-.187L13 8");
}
</style><g class="ft5dv1b6b"><path class="f-imhsbzy"/><path class="okfxnr7dx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:search-chart-duotone-round"} {...others} />);
}

export default Component;
