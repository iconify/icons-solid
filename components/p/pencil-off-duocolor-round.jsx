import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.a745wvbom {
  stroke-opacity: 0.4;
  d: path("M8 20H4v-4M2 3l19 19");
}

.l0qo6cb0w {
  d: path("m4 16l5.5-5.5M13 7l1-1a2.828 2.828 0 1 1 4 4l-1 1m-3.5 3.5L8 20");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="a745wvbom"/><path class="l0qo6cb0w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:pencil-off-duocolor-round"} {...others} />);
}

export default Component;
