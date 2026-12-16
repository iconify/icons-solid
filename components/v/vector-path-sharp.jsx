import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.s5xaz1b-u {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M17 2L22 2L22 7L17 7L17 2ZM2 17L7 17L7 22L2 22L2 17ZM17 4.5L4.5 4.5L4.5 17");
}
</style><path class="s5xaz1b-u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:vector-path-sharp"} {...others} />);
}

export default Component;
