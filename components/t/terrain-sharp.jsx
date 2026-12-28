import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.dh2n20bno {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 11.2L8.5 3L12.4 8L15 5L22 11.2L22 16.12L12 21L2 16.12L2 11.2ZM2 11.2L12 16.2L22 11.2M12 16.2L12 21");
}
</style><path class="dh2n20bno"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:terrain-sharp"} {...others} />);
}

export default Component;
