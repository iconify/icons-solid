import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.emyqwebsm {
  d: path("M6.111 21a3.111 3.111 0 1 1 0-6.222c1.556-4.667 8.556-3.89 8.556 1.555a2.333 2.333 0 0 1 0 4.667Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.vmymmzbcv {
  stroke-opacity: 0.4;
  d: path("M7.131 8.326a3.11 3.11 0 0 1 2.98-2.215c1.556-4.667 8.556-3.889 8.556 1.556a2.333 2.333 0 0 1 0 4.666");
}
</style><g class="nrj6p8qat"><path class="vmymmzbcv"/><path class="emyqwebsm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:clouds-duocolor-sharp"} {...others} />);
}

export default Component;
