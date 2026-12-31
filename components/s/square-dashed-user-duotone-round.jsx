import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.n781-7b-l {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 6a3 3 0 0 1 3-3m12 0a3 3 0 0 1 3 3m0 12a3 3 0 0 1-3 3M6 21a3 3 0 0 1-3-3m7-15h4m7 7v4m-7 7h-4m-7-7v-4m6 0a3 3 0 1 0 6 0a3 3 0 0 0-6 0M6 21a6.5 6.5 0 0 1 12 0");
}

.x5jv6gb7s {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M9 10a3 3 0 1 1 6 0a3 3 0 0 1-6 0M6 21a6.5 6.5 0 0 1 12 0Z");
}
</style><g class="ft5dv1b6b"><path class="x5jv6gb7s"/><path class="n781-7b-l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:square-dashed-user-duotone-round"} {...others} />);
}

export default Component;
