import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.yk8z4wbvo {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 21C5.0144 15.6667 8.3477 13 12 13C15.6523 13 18.9856 15.6667 22 21ZM12 3L21 6L12 9L12 3ZM12 3L12 13");
}
</style><path class="yk8z4wbvo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:flag-hill-sharp"} {...others} />);
}

export default Component;
