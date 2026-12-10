import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.ioxm8ocul {
  d: path("M7 19h14");
}

.sa97qab2r {
  d: path("M3 9h11a3 3 0 1 0 -3 -3");
}
</style><g class="hntgybcog"><path class="sa97qab2r"/><path class="ioxm8ocul"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconmind:wind-light-outline-thin"} {...others} />);
}

export default Component;
