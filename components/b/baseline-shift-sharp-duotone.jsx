import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.p1aq9bbhp {
  stroke-opacity: 0.4;
  d: path("M1.928 14.6273L7 2L12.072 14.6273M4.188 9L9.812 9M1 22L23 22");
}

.snfpzabbj {
  d: path("M19 19L19 2M15.7071 5.2929L19 2L22.2929 5.2929");
}
</style><g class="gp_8x1bzb"><path class="p1aq9bbhp"/><path class="snfpzabbj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:baseline-shift-sharp-duotone"} {...others} />);
}

export default Component;
