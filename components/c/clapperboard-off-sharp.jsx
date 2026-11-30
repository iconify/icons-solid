import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.flr3r_bps {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7.6569 3L8.6569 3L21 3L21 15.3431L21 16.3431M21 21L3 21L3 3M12.6569 8L13.6569 8L21 8M15.5 8L17.5 3M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="flr3r_bps"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:clapperboard-off-sharp"} {...others} />);
}

export default Component;
