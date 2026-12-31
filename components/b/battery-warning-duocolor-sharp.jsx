import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.jyeouccqg {
  stroke-opacity: 0.4;
  d: path("M11 7v6m0 4h.01");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rarvb4imk {
  d: path("M7 7H3v10h4m8-10h3v10h-3m6-7v4");
}
</style><g class="nrj6p8qat"><path class="jyeouccqg"/><path class="rarvb4imk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:battery-warning-duocolor-sharp"} {...others} />);
}

export default Component;
