import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.phl1oub2d {
  stroke-opacity: 0.4;
  d: path("M18 15v3m0 3h.01");
}

.ryct6xb7o {
  d: path("M13.859 20.749A8.95 8.95 0 0 1 8 20l-5 1l1-5a8.944 8.944 0 1 1 16.926-4.569");
}
</style><g class="nrj6p8qat"><path class="phl1oub2d"/><path class="ryct6xb7o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:chat-circle-warning-corner-duocolor-sharp"} {...others} />);
}

export default Component;
