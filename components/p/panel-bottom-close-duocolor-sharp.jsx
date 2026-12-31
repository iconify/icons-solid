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

.sr3_d6bwh {
  stroke-opacity: 0.4;
  d: path("m9 8l3 3l3-3");
}

.xolgn9bzz {
  d: path("M4 4h16v16H4Zm0 11h16");
}
</style><g class="nrj6p8qat"><path class="sr3_d6bwh"/><path class="xolgn9bzz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:panel-bottom-close-duocolor-sharp"} {...others} />);
}

export default Component;
