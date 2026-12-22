import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.l9x4mfbuq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6h9v7h-6a4.001 4.001 0 0 0-3.465 6.011V20H3V4h7Z");
}

.z-e5q4bdx {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.535 20H3V4h7l2 2h9v7m-6 4h6");
}
</style><g class="ft5dv1b6b"><path class="l9x4mfbuq"/><path class="z-e5q4bdx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:folder-minus-corner-duotone-sharp"} {...others} />);
}

export default Component;
