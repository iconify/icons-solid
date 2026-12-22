import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.mqqc8s5bx {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M14 3a2 2 0 1 1-4 0Zm4 10l2 8H4l2-8Z");
}

.msflhobcn {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6 13h12l2 8H4Zm8-10a2 2 0 1 1-4 0M5 17h14m-9-4l-1 8m5-8l1 8m2-18h2m-3.464 3.536L16.95 7.95M8.464 6.536L7.05 7.95M7 3H5m7 5v1");
}
</style><g class="ft5dv1b6b"><path class="mqqc8s5bx"/><path class="msflhobcn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:solar-panel-sun-duotone-round"} {...others} />);
}

export default Component;
