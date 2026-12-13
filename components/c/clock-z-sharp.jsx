import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.kicf701bd {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 2L12 2C6.4771 2 2 6.4772 2 12C2 17.5229 6.4771 22 12 22C17.5228 22 22 17.5229 22 12L22 11M12 18.5L12 12L8.4855 6.1425M15 2L22 2L16 8L23 8");
}
</style><path class="kicf701bd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:clock-z-sharp"} {...others} />);
}

export default Component;
