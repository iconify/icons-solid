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

.t-7gy78_d {
  d: path("M5 11V7a4 4 0 0 1 4-4h4m6 6v2m-6-8l6 6m-6-6v4a2 2 0 0 0 2 2h4");
}

.y2rjefb2a {
  stroke-opacity: 0.4;
  d: path("M3 21v-6l2 3l2-3v6m3 0v-6m0 0h2c1.1 0 2 .9 2 2s-.9 2-2 2h-2m9-4l-2 4h4m0-1v3");
}
</style><g class="nrj6p8qat"><path class="y2rjefb2a"/><path class="t-7gy78_d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:file-mp4-duocolor-round"} {...others} />);
}

export default Component;
