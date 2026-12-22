import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.blf22lpek {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 4h18v6H3zm8 16H3v-6h8.128M7 7zm0 10zm14 3a3.605 3.605 0 0 1-6 0m2 0h-2v2m0-6a3.605 3.605 0 0 1 6 0m-2 0h2v-2");
}

.bswq54b6r {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 10H3V4h18ZM11 20H3v-6h8.128v.978A4 4 0 0 0 11 16Z");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="bswq54b6r"/><path class="blf22lpek"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:server-sync-corner-duotone-sharp"} {...others} />);
}

export default Component;
