import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.py8w6cb0k {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M17 5a4 4 0 0 1 4 4v.02l-1 .005l-3.237 1.164a4 4 0 0 0-1.595.979l-4 4A4 4 0 0 0 10 18v1H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4Zm-3 13l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21h-3Z");
}

.vsaev7fgs {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 19H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v.02M3 9h18M7 15h4m3 6v-3l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21z");
}
</style><g class="ft5dv1b6b"><path class="py8w6cb0k"/><path class="vsaev7fgs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:credit-card-edit-corner-duotone-round"} {...others} />);
}

export default Component;
