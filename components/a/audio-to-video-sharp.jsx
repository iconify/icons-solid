import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.kqg2s64li {
  fill: currentColor;
  d: path("M11 10.9L16 13.5L11 16.1L11 10.9Z");
  stroke: none;
}

.l-6hjkbbx {
  d: path("M2 2.5L2 6.5M6 1L6 8M10 2.5L10 6.5M13 5L22 5L22 22L5 22L5 10");
}
</style><g class="gp_8x1bzb"><path class="l-6hjkbbx"/><path class="kqg2s64li"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:audio-to-video-sharp"} {...others} />);
}

export default Component;
