import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.u06p20p2c {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6 10L6 8C6 4.6863 8.6863 2 12 2C15.3137 2 18 4.6863 18 8L18 10M12 2L12 10M2 14L22 14M2 22L22 22M4 14L4 22M9 14L9 22M15 14L15 22M20 14L20 22");
}
</style><path class="u06p20p2c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:balcony"} {...others} />);
}

export default Component;
