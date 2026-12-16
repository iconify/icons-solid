import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.kd2dpbc9m {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.4996 6.3403L12 3L14.7896 9.2104L21 12L17.6597 13.5004M14.7896 14.7896L12 21L9.2104 14.7896L3 12L9.2104 9.2104M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="kd2dpbc9m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:sparkle-off-sharp"} {...others} />);
}

export default Component;
