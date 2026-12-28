import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.a20mrnbvc {
  d: path("M4 17L4 21L11 21M13.7071 18.7071L16 21L20.2929 16.7071");
}

.ccx_2u5al {
  stroke-opacity: 0.4;
  d: path("M12 2L12 14M7.7071 9.7071L12 14L16.2929 9.7071");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="gp_8x1bzb"><path class="ccx_2u5al"/><path class="a20mrnbvc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:download-check-sharp-two-tone"} {...others} />);
}

export default Component;
