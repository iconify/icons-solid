import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cj56k-bzj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 9h16a8.06 8.06 0 0 1-8 7.062A8.06 8.06 0 0 1 4 9");
}

.ft5dv1b6b {
  fill: none;
}

.gnq2c9b6h {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 9h18M4 9a8.062 8.062 0 0 0 16 0M8 3v2m4-2v2m4-2v2M8 15l-2 6m10-6l2 6");
}
</style><g class="ft5dv1b6b"><path class="cj56k-bzj"/><path class="gnq2c9b6h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:grill-duotone-round"} {...others} />);
}

export default Component;
