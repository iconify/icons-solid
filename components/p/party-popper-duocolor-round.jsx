import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ha7085b9x {
  d: path("M7 9L3.632 19.103a1 1 0 0 0 1.265 1.265L15 17c-2 2-10-6-8-8m0 0c2-2 10 6 8 8S5 11 7 9");
}

.il6bgobqb {
  stroke-opacity: 0.4;
  d: path("M11 3v2m5 3l2-2m1 7h2M15 3h.01M21 9h-.01");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="il6bgobqb"/><path class="ha7085b9x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:party-popper-duocolor-round"} {...others} />);
}

export default Component;
