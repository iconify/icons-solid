import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ew8c3cb8c {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 16.019V19H3V5h18v7.12a4 4 0 0 0-1-.12h-3.98A4 4 0 0 0 12 16.019");
}

.ft5dv1b6b {
  fill: none;
}

.rhp-e3blf {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 19H3V5h18v7M3 5l6 6h6l6-6m-5 11l4 4m0-4l-4 4");
}
</style><g class="ft5dv1b6b"><path class="ew8c3cb8c"/><path class="rhp-e3blf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:mail-close-corner-duotone-sharp"} {...others} />);
}

export default Component;
