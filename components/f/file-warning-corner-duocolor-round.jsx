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

.p_getjb8i {
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h5M13 3l6 6m-6-6v4a2 2 0 0 0 2 2h4");
}

.phl1oub2d {
  stroke-opacity: 0.4;
  d: path("M18 15v3m0 3h.01");
}
</style><g class="nrj6p8qat"><path class="phl1oub2d"/><path class="p_getjb8i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:file-warning-corner-duocolor-round"} {...others} />);
}

export default Component;
