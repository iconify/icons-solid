import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.bxd1-pb1c {
  stroke-opacity: 0.4;
  d: path("m12 15l-1 4l1 2l1-2z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.r8fta2bsh {
  d: path("M8 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M6 21a6 6 0 1 1 12 0");
}
</style><g class="nrj6p8qat"><path class="bxd1-pb1c"/><path class="r8fta2bsh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:user-tie-duocolor-sharp"} {...others} />);
}

export default Component;
