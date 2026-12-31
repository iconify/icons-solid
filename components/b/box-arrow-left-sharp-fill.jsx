import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.amb96kbpk {
  d: path("M2 6.8477L12 12L22 6.8477M12 12L12 22L2 17.1523L2 6.8477L12 2L22 6.8477L22 13M23 19L16 19M19.2929 15.7071L16 19L19.2929 22.2929");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.vu_-bn-me {
  fill: currentColor;
  d: path("M22 6.8477L22 13L13 13L13 22L12 22L2 17.1523L2 6.8477L12 12Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="vu_-bn-me"/><path class="amb96kbpk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:box-arrow-left-sharp-fill"} {...others} />);
}

export default Component;
