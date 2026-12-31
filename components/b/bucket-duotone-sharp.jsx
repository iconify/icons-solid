import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.e96np_brn {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 10h14l-2 11H7zm-2 0h18M5 10a7 7 0 0 1 14 0");
}

.ft5dv1b6b {
  fill: none;
}

.x742u3bws {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m19 10l-2 11H7L5 10Z");
}
</style><g class="ft5dv1b6b"><path class="x742u3bws"/><path class="e96np_brn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:bucket-duotone-sharp"} {...others} />);
}

export default Component;
