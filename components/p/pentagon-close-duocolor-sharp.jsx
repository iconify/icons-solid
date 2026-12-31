import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.oylsu_baf {
  d: path("m12 3l9 7l-3 11H6L3 10z");
}

.zw4fk4mhq {
  stroke-opacity: 0.4;
  d: path("m10 11l4 4m0-4l-4 4");
}
</style><g class="nrj6p8qat"><path class="zw4fk4mhq"/><path class="oylsu_baf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:pentagon-close-duocolor-sharp"} {...others} />);
}

export default Component;
