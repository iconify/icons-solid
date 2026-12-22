import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.dqiqyzbkl {
  stroke-opacity: 0.4;
  d: path("M3 4v4m0-2h18m0-2v4");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.r9s0abcyx {
  d: path("M3 14a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm3-2v3m4-3v2m4-2v2m4-2v3");
}
</style><g class="nrj6p8qat"><path class="dqiqyzbkl"/><path class="r9s0abcyx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:ruler-measure-duocolor"} {...others} />);
}

export default Component;
