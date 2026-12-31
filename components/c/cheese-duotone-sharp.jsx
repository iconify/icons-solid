import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.hqt9nq8bo {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m3 10l12-6a6 6 0 0 1 6 6v10h-9a3 3 0 0 0-6 0H3zm0 0h18m-9 0c0 5.33 5 5.33 5 0");
}

.u61s5bcxc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m3 10l12-6a6 6 0 0 1 6 6v10h-9a3 3 0 1 0-6 0H3Z");
}
</style><g class="ft5dv1b6b"><path class="u61s5bcxc"/><path class="hqt9nq8bo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:cheese-duotone-sharp"} {...others} />);
}

export default Component;
