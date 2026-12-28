import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.y9zyxsbne {
  fill: currentColor;
  d: path("M2 9.5014L12 15.1514L22 9.5014L22 14.4986L12 20L2 14.4986Z");
  stroke: none;
}

.yrrjhhbes {
  d: path("M12 4L22 9.5014L22 14.4986L12 20L2 14.4986L2 9.5014ZM2 9.5014L12 15.1514L22 9.5014M12 15.1514L12 20M17 6.7507L7 12.3264M7 6.7507L17 12.3264");
}
</style><g class="gp_8x1bzb"><path class="y9zyxsbne"/><path class="yrrjhhbes"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:layer-grid-sharp-fill"} {...others} />);
}

export default Component;
