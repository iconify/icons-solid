import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.mn_3ocbsy {
  stroke-opacity: 0.4;
  d: path("m14 15l1.684 5.051a.414.414 0 0 1-.578.502l-2.659-1.33a1 1 0 0 0-.894 0l-2.659 1.33a.414.414 0 0 1-.578-.502L10 15");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.wxe2_ouwj {
  d: path("M6 9a6 6 0 1 0 12 0A6 6 0 0 0 6 9");
}
</style><g class="nrj6p8qat"><path class="mn_3ocbsy"/><path class="wxe2_ouwj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:award-duocolor"} {...others} />);
}

export default Component;
