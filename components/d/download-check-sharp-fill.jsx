import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.zw-nk16si {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 2L12 14M7.7071 9.7071L12 14L16.2929 9.7071M4 17L4 21L11 21M13.7071 18.7071L16 21L20.2929 16.7071");
}
</style><path class="zw-nk16si"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:download-check-sharp-fill"} {...others} />);
}

export default Component;
