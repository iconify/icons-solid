import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.l8qop_byx {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m4.414 3.414l16.172 16.172A.827.827 0 0 1 20 21H7a4 4 0 0 1-4-4V4a.828.828 0 0 1 1.414-.586");
}

.rsv-fibwv {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 11l8.586 8.586A.828.828 0 0 1 20 21H7a4 4 0 0 1-4-4V4a.828.828 0 0 1 1.414-.586zM3 9h2m-2 4h4m-4 4h2");
}
</style><g class="ft5dv1b6b"><path class="l8qop_byx"/><path class="rsv-fibwv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:ruler-triangle-duotone-round"} {...others} />);
}

export default Component;
