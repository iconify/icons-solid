import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.ufwedhb4e {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3h18v18H3Zm3 7h.01M6 14h.01M10 6h.01m-.51 4a.5.5 0 1 0 1 0a.5.5 0 0 0-1 0m.5 0h.01m-.51 4a.5.5 0 1 0 1 0a.5.5 0 0 0-1 0m.5 0h.01M10 18h.01M14 6h.01m-.51 4a.5.5 0 1 0 1 0a.5.5 0 0 0-1 0m.5 0h.01m-.51 4a.5.5 0 1 0 1 0a.5.5 0 0 0-1 0m.5 0h.01M14 18h.01M18 10h.01M18 14h.01");
}

.vvmflk4-r {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 3h18v18H3Z");
}
</style><g class="ft5dv1b6b"><path class="vvmflk4-r"/><path class="ufwedhb4e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:background-blur-duotone-sharp"} {...others} />);
}

export default Component;
