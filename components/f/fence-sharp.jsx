import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.gzpyeuxvb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 20L5 7.1392L7.5 4L10 7.1392L10 20ZM14 20L14 7.1392L16.5 4L19 7.1392L19 20ZM1 9L5 9M10 9L14 9M19 9L23 9M1 15L5 15M10 15L14 15M19 15L23 15");
}
</style><path class="gzpyeuxvb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:fence-sharp"} {...others} />);
}

export default Component;
