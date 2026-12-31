import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.k_r3lbccy {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m14 7l3 9l-5 5l-5-5l3-9l-2-4h8Z");
}

.lp8xcdbzi {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m14 7l3 9l-5 5l-5-5l3-9m0 0L8 3h8l-2 4Z");
}
</style><g class="ft5dv1b6b"><path class="k_r3lbccy"/><path class="lp8xcdbzi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:tie-duotone-sharp"} {...others} />);
}

export default Component;
