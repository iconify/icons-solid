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

.qq0eftbbl {
  d: path("m6 5l8-2v18H6zM3 21h11m4 0h3M14 5h4v16");
}

.z_ao2-ups {
  stroke-opacity: 0.4;
  d: path("M10 12h.01");
}
</style><g class="nrj6p8qat"><path class="z_ao2-ups"/><path class="qq0eftbbl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:door-open-duocolor-sharp"} {...others} />);
}

export default Component;
