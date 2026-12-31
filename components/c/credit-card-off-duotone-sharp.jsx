import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.d3gwcfbjz {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M20 19H3V5h3m6 0h9v9M3 9h7m6 0h5M7 15h4M3 2l19 19");
}

.ft5dv1b6b {
  fill: none;
}

.iek-wubdt {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 19H3V5h3ZM12 5h9v9Z");
}
</style><g class="ft5dv1b6b"><path class="iek-wubdt"/><path class="d3gwcfbjz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:credit-card-off-duotone-sharp"} {...others} />);
}

export default Component;
