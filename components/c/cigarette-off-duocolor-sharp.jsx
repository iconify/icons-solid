import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.lmxlbqbeq {
  stroke-opacity: 0.4;
  d: path("m3 2l19 19");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.uerspvbig {
  d: path("M20 19H3v-4h13m-8 0v4M19 5c1.5.75 1.5 2.25 0 3s-1.5 2.25 0 3");
}
</style><g class="nrj6p8qat"><path class="lmxlbqbeq"/><path class="uerspvbig"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:cigarette-off-duocolor-sharp"} {...others} />);
}

export default Component;
