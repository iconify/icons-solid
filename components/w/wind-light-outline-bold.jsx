import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ioxm8ocul {
  d: path("M7 19h14");
}

.s0phu2bbs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2-5px, 2.5px);
}

.sa97qab2r {
  d: path("M3 9h11a3 3 0 1 0 -3 -3");
}
</style><g class="s0phu2bbs"><path class="sa97qab2r"/><path class="ioxm8ocul"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconmind:wind-light-outline-bold"} {...others} />);
}

export default Component;
