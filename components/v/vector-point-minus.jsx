import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.z0mm5qbvl {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 8L13 8C13.5523 8 14 8.4477 14 9L14 13C14 13.5523 13.5523 14 13 14L9 14C8.4477 14 8 13.5523 8 13L8 9C8 8.4477 8.4477 8 9 8ZM2 19C2 15 4.5 11 8 11M14 11C18 11 22 9 22 5M16 19L22 19");
}
</style><path class="z0mm5qbvl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:vector-point-minus"} {...others} />);
}

export default Component;
