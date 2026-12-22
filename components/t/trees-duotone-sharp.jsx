import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.akkj1bngg {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m8 5l4 6h-2l3 6H3l3-6H4Z");
}

.ft5dv1b6b {
  fill: none;
}

.sfre7tbyk {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m8 5l4 6h-2l3 6H3l3-6H4zm0 12v4m6-15l2-3l5 7h-3l3 7h-4m0 0v4");
}
</style><g class="ft5dv1b6b"><path class="akkj1bngg"/><path class="sfre7tbyk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:trees-duotone-sharp"} {...others} />);
}

export default Component;
