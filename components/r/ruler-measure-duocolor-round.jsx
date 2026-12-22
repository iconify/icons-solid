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

.s19cdkbuo {
  d: path("M3 15a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Zm3-3v3m4-3v2m4-2v2m4-2v3");
}
</style><g class="nrj6p8qat"><path class="dqiqyzbkl"/><path class="s19cdkbuo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:ruler-measure-duocolor-round"} {...others} />);
}

export default Component;
