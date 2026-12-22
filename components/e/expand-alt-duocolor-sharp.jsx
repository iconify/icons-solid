import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ta6c2ebba {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 3H3v4m0-4l6 6m8-6h4v4m0-4l-6 6m2 12h4v-4m0 4l-6-6m-8 6H3v-4m0 4l6-6");
}
</style><path class="ta6c2ebba"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:expand-alt-duocolor-sharp"} {...others} />);
}

export default Component;
