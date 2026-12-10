import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.n7dxlbp_j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 2L14 2M4 7L7 7M12.6569 7L20 7M18 18L18 19C18 20.6569 16.6569 22 15 22L9 22C7.3432 22 6 20.6569 6 19L6 7L7 7M12.6569 7L18 7L18 12.3431M2 2L22 22");
}
</style><path class="n7dxlbp_j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:bin-off"} {...others} />);
}

export default Component;
