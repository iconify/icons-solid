import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.qe2pgcb3v {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M22 6.8477L12 12L12 22L22 17.1523ZM17.9501 4.8844L12 2L2 6.8477L2 17.1523L8.5638 20.3342M9.3332 10.626L2 6.8477");
}
</style><path class="qe2pgcb3v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:box-face-right-sharp"} {...others} />);
}

export default Component;
