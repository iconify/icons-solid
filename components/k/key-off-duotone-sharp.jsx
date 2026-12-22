import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.psbeumblf {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m14 10l7-7M9.128 11.128a5 5 0 1 0 3.745 3.745M16 8l2 2m1-5l2 2M2 4l18 18");
}

.y-s360h1m {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12.872 14.872a5 5 0 1 1-3.744-3.744Z");
}
</style><g class="ft5dv1b6b"><path class="y-s360h1m"/><path class="psbeumblf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:key-off-duotone-sharp"} {...others} />);
}

export default Component;
