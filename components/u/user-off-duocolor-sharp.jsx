import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.lmnphsste {
  d: path("M15.284 9.284a4 4 0 0 0-5.568-5.568");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ul8cojbtp {
  stroke-opacity: 0.4;
  d: path("M6 21a6 6 0 1 1 12 0M2 2l20 20");
}
</style><g class="nrj6p8qat"><path class="ul8cojbtp"/><path class="lmnphsste"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:user-off-duocolor-sharp"} {...others} />);
}

export default Component;
