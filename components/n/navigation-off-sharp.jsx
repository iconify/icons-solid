import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.zia-snbqm {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M19 19L12 16.8739L5 19L9.6667 9.6667M11.0347 6.9306L12 5L14.0014 9.0029M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="zia-snbqm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:navigation-off-sharp"} {...others} />);
}

export default Component;
