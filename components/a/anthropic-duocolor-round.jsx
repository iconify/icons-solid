import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.t6kga_bie {
  stroke-opacity: 0.4;
  d: path("m3.55 19l5.6-14l5.6 14m-9.5-4.25h7.8");
}

.vjx-r52jh {
  d: path("m14.85 5l5.6 14");
}
</style><g class="nrj6p8qat"><path class="t6kga_bie"/><path class="vjx-r52jh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:anthropic-duocolor-round"} {...others} />);
}

export default Component;
