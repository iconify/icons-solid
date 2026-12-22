import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.j9-u85gxe {
  d: path("M3 21h18M4 21V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pz9aw6slc {
  stroke-opacity: 0.4;
  d: path("M8 21v-6a4 4 0 1 1 8 0v6");
}
</style><g class="nrj6p8qat"><path class="pz9aw6slc"/><path class="j9-u85gxe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:building-arch-duocolor"} {...others} />);
}

export default Component;
