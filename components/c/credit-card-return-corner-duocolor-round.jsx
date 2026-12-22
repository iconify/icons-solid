import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.nh_zq0bzl {
  d: path("M10 19H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v2M3 9h18M7 15h4");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zczc9ccrp {
  stroke-opacity: 0.4;
  d: path("M21 15v1a2 2 0 0 1-2 2h-5m3-3l-3 3l3 3");
}
</style><g class="nrj6p8qat"><path class="zczc9ccrp"/><path class="nh_zq0bzl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:credit-card-return-corner-duocolor-round"} {...others} />);
}

export default Component;
