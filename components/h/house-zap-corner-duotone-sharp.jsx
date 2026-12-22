import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.jzobice1p {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12.537 21H4V10l8-7l7.699 6.737M19 15l-3 3h4l-3 3");
}

.xjyp6eb7k {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m19.041 10.489l-1.649.841l-.043.021a3.9 3.9 0 0 0-1.181.817l-3 3a4.01 4.01 0 0 0-.945 4.165l.314.941V21H4V10l8-7l7.699 6.737Z");
}
</style><g class="ft5dv1b6b"><path class="xjyp6eb7k"/><path class="jzobice1p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:house-zap-corner-duotone-sharp"} {...others} />);
}

export default Component;
