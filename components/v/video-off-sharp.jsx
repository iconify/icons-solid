import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.sgdg8_b6n {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M17 17L17 18L2 18L2 6L6 6M10.6569 6L11.6569 6L17 6L17 11.3431L17 12.3431M17 10L22 7.5L22 16.5M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="sgdg8_b6n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:video-off-sharp"} {...others} />);
}

export default Component;
