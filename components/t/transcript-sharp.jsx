import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ps5dq2uoe {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 2L21 2L21 22L7 22L7 11M3 2.5L3 7.5M7 1L7 9M11 2.5L11 7.5M10 14L16 14M10 18L18 18");
}
</style><path class="ps5dq2uoe"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:transcript-sharp"} {...others} />);
}

export default Component;
