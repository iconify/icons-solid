import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.juumokhyk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M18 8h3v10H3V8h7m-3 4v2m0 4l-1 2m11-2l1 2M10 8a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4 0h.01");
}
</style><path class="juumokhyk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:projector-sharp"} {...others} />);
}

export default Component;
