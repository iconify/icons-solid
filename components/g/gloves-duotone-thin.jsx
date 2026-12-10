import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.d_rx4pb0x {
  d: path("M6 18V7a3 3 0 0 1 6 0v11Z");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.ihrdcjwsf {
  fill: currentColor;
  d: path("M6 18V7a3 3 0 0 1 6 0v11Z");
  opacity: var(--svg-opacity--0-2, 0.2);
  stroke: none;
}

.knrlje29s {
  fill: currentColor;
  d: path("M15 18v-8a2.5 2.5 0 0 1 5 0v8Z");
  opacity: var(--svg-opacity--0-2, 0.2);
  stroke: none;
}

.m28zkyqfc {
  d: path("M6 14h6");
}

.m3frinioa {
  d: path("M15 15h5");
}

.ohpem_bsj {
  d: path("M15 18v-8a2.5 2.5 0 0 1 5 0v8Z");
}
</style><g class="hntgybcog"><path class="ihrdcjwsf"/><path class="knrlje29s"/><path class="d_rx4pb0x"/><path class="ohpem_bsj"/><path class="m28zkyqfc"/><path class="m3frinioa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconmind:gloves-duotone-thin"} {...others} />);
}

export default Component;
