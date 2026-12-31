import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.bcrqezb5d {
  d: path("M3 7h4l3-3h4l3 3h4v13H3z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zk9pwx92l {
  stroke-opacity: 0.4;
  d: path("M15 15a3.605 3.605 0 0 1-6 0m2 0H9v2m0-6a3.605 3.605 0 0 1 6 0m-2 0h2V9");
}
</style><g class="nrj6p8qat"><path class="zk9pwx92l"/><path class="bcrqezb5d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:camera-switch-duocolor-sharp"} {...others} />);
}

export default Component;
