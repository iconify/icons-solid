import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.x13k5_b4j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6 3L3 6l3 3M3 6h7m6 4h4V6m0 4l-6-6M9 17l-3-3l-3 3m3-3v7m13-1h-4v-4m0 4l6-6");
}
</style><path class="x13k5_b4j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:arrow-scatter-duocolor-sharp"} {...others} />);
}

export default Component;
