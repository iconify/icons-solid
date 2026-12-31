import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.qihq48g8b {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8.6851 4.7607C9.4042 3.6983 10.6206 3 12 3C14.2091 3 16 4.7909 16 7M20 20L20 21L4 21L4 7L7 7M11.6569 7L20 7L20 15.3431M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="qihq48g8b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:handbag-off-sharp"} {...others} />);
}

export default Component;
