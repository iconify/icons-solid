import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.ho95qgbvx {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 21H3V3h18v9M3 16l5-5l3.786 3.786M12 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0m4 8l4 4m0-4l-4 4");
}

.onti02byb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 12.12a4 4 0 0 0-1-.12h-3.985A4 4 0 0 0 12 16.019V20c-.002.336.038.674.12 1H3V3h18Z");
}
</style><g class="ft5dv1b6b"><path class="onti02byb"/><path class="ho95qgbvx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:image-close-corner-duotone-sharp"} {...others} />);
}

export default Component;
